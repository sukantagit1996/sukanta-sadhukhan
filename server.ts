import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_CATEGORIES = new Set([
  'Motor Insurance',
  'Health Insurance',
  'Life Insurance',
  'General Insurance',
  'Commercial Insurance',
  'Policy Renewal',
  'Other Enquiry',
]);

interface StoredEnquiry {
  referenceId: string;
  fullName: string;
  mobileNumber: string;
  insuranceCategory: string;
  message: string;
  language: 'en' | 'bn';
  submittedAt: string;
}

// Bounded in-memory log for the running instance (not exposed publicly to protect PII).
const MAX_STORED_ENQUIRIES = 500;
const enquiryLog: StoredEnquiry[] = [];

// Simple in-memory per-IP rate limiter for POST /api/enquiries
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(clientKey) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS,
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(clientKey, timestamps);
  if (rateBuckets.size > 2000) {
    for (const [key, list] of rateBuckets.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) {
        rateBuckets.delete(key);
      } else {
        rateBuckets.set(key, fresh);
      }
    }
  }
  return false;
}

function normalizeIndianMobile(raw: string): string | null {
  const digitsOnly = raw.replace(/[\s\-()+]/g, '');
  let normalized = digitsOnly;
  if (normalized.length === 12 && normalized.startsWith('91')) {
    normalized = normalized.slice(2);
  } else if (normalized.length === 11 && normalized.startsWith('0')) {
    normalized = normalized.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(normalized)) {
    return null;
  }
  return normalized;
}

function sanitizeSingleLine(input: string, maxLen: number): string {
  return input
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function sanitizeMultiLine(input: string, maxLen: number): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const randomCode = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `SS-${year}-${randomCode}`;
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/enquiries', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries submitted recently. Please wait a few minutes or call 9073638507 directly.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    const rawName = typeof body.fullName === 'string' ? body.fullName : '';
    const rawMobile = typeof body.mobileNumber === 'string' ? body.mobileNumber : '';
    const rawCategory = typeof body.insuranceCategory === 'string' ? body.insuranceCategory : '';
    const rawMessage = typeof body.message === 'string' ? body.message : '';
    const rawLang = body.language === 'bn' ? 'bn' : 'en';

    const fullName = sanitizeSingleLine(rawName, 100);
    const mobileNumber = normalizeIndianMobile(rawMobile);
    const insuranceCategory = ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : null;
    const message = sanitizeMultiLine(rawMessage, 1000);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!mobileNumber) {
      fieldErrors.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!insuranceCategory) {
      fieldErrors.insuranceCategory = 'Please choose a valid insurance category.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const record: StoredEnquiry = {
      referenceId: generateReferenceId(),
      fullName,
      mobileNumber: mobileNumber!,
      insuranceCategory: insuranceCategory!,
      message,
      language: rawLang,
      submittedAt: new Date().toISOString(),
    };

    enquiryLog.push(record);
    if (enquiryLog.length > MAX_STORED_ENQUIRIES) {
      enquiryLog.shift();
    }

    console.info(
      `[Enquiry Recorded] ref=${record.referenceId} category="${record.insuranceCategory}" lang=${record.language}`,
    );

    res.status(201).json({
      ok: true,
      enquiry: {
        referenceId: record.referenceId,
        fullName: record.fullName,
        mobileNumber: record.mobileNumber,
        insuranceCategory: record.insuranceCategory,
        message: record.message,
        submittedAt: record.submittedAt,
      },
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('/{*splat}', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

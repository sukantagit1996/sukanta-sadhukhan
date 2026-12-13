import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ProvidersSection } from './components/ProvidersSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import type { Language, ServiceItem } from './data/siteContent';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [selectedEnquiryCategory, setSelectedEnquiryCategory] =
    useState<string>('Motor Insurance');

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
  }, [lang]);

  const handleSelectCategoryForEnquiry = (categoryValue: string) => {
    setSelectedEnquiryCategory(categoryValue);
    setActiveService(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#F5F7FA] text-[#0B1F3A] ${
        lang === 'bn' ? 'font-bengali' : 'font-sans'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B1F3A] focus:text-white focus:rounded-md"
      >
        {lang === 'bn' ? 'মূল বিষয়বস্তুতে যান' : 'Skip to main content'}
      </a>

      <Navbar lang={lang} onLanguageChange={setLang} />

      <main id="main-content" className="flex-1">
        <HeroSection lang={lang} onLanguageChange={setLang} />
        <AboutSection lang={lang} />
        <ServicesSection lang={lang} onExploreService={setActiveService} />
        <ProvidersSection lang={lang} />
        <WhyChooseSection lang={lang} />
        <ProcessSection lang={lang} />
        <TestimonialsSection lang={lang} />
        <FaqSection lang={lang} />
        <ContactSection
          lang={lang}
          preselectedCategory={selectedEnquiryCategory}
        />
      </main>

      <Footer
        lang={lang}
        onLanguageChange={setLang}
        onSelectService={setActiveService}
        onOpenLegal={setLegalDoc}
      />

      <FloatingWhatsApp lang={lang} />

      <ServiceDetailModal
        service={activeService}
        lang={lang}
        onClose={() => setActiveService(null)}
        onSelectForEnquiry={handleSelectCategoryForEnquiry}
      />

      <LegalModal
        docType={legalDoc}
        lang={lang}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}

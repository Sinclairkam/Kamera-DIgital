/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import IndustrySpotlight from './components/IndustrySpotlight';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Process from './components/Process';
import FAQ from './components/FAQ';
import ContactFooter from './components/ContactFooter';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<string>('essential');

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; // height of navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleConsultationTrigger = (packageName?: string) => {
    if (packageName) {
      const pkgMap: Record<string, string> = {
        'Starter Presence': 'starter',
        'Essential Growth': 'essential',
        'Business Professional': 'business'
      };
      setSelectedPackage(pkgMap[packageName] || 'essential');
    }
    scrollToSection('#consultation');
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 selection:bg-cyan-400 selection:text-slate-950 font-sans antialiased overflow-x-hidden">
      {/* Floating Header Navigation */}
      <Navbar onConsultationClick={() => handleConsultationTrigger()} />
      
      {/* Hero Presentation */}
      <Hero 
        onConsultationClick={() => handleConsultationTrigger()} 
        onPackagesClick={() => scrollToSection('#pricing')} 
      />
      
      {/* Trust & Local Search Signals */}
      <TrustBar />
      
      {/* Social Media vs Website Comparison tab switcher */}
      <IndustrySpotlight />
      
      {/* 4-Card Offerings Grid */}
      <Services />
      
      {/* Portfolio Case Study with Viewport and Image Switcher */}
      <Portfolio />
      
      {/* Custom transparent plans */}
      <Pricing onConsultationClick={handleConsultationTrigger} />
      
      {/* 8-Day linear roadmap */}
      <Process />
      
      {/* Value statement & Toggle Accordion FAQs */}
      <FAQ />
      
      {/* Client intake booking system and WhatsApp triggers */}
      <ContactFooter selectedPackage={selectedPackage} />
    </div>
  );
}


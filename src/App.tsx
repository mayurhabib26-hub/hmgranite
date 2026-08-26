import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandIntro } from './components/BrandIntro';
import { GraniteCollection } from './components/GraniteCollection';
import { SignatureCollection } from './components/SignatureCollection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ApplicationsSection } from './components/ApplicationsSection';
import { TransformationShowcase } from './components/TransformationShowcase';
import { FinishesSection } from './components/FinishesSection';
import { CraftsmanshipProcess } from './components/CraftsmanshipProcess';
import { ProjectPortfolio } from './components/ProjectPortfolio';
import { InteractiveVisualizer } from './components/InteractiveVisualizer';
import { TrustAndStats } from './components/TrustAndStats';
import { Testimonials } from './components/Testimonials';
import { InstagramShowcase } from './components/InstagramShowcase';
import { ContactAndEnquiry } from './components/ContactAndEnquiry';
import { Footer } from './components/Footer';
import { SampleKitDrawer } from './components/SampleKitDrawer';
import { StoneConsultantModal } from './components/StoneConsultantModal';
import { GraniteProduct } from './types';
import { GraniteDetailModal } from './components/GraniteDetailModal';

export default function App() {
  const [selectedSamples, setSelectedSamples] = useState<string[]>([
    'absolute-black',
    'imperial-white',
  ]);
  const [sampleDrawerOpen, setSampleDrawerOpen] = useState(false);
  const [consultantModalOpen, setConsultantModalOpen] = useState(false);
  const [prefilledGraniteName, setPrefilledGraniteName] = useState<string>('Absolute Black');
  const [inspectorGranite, setInspectorGranite] = useState<GraniteProduct | null>(null);

  const handleToggleSample = (graniteId: string) => {
    setSelectedSamples((prev) => {
      if (prev.includes(graniteId)) {
        return prev.filter((id) => id !== graniteId);
      } else {
        if (prev.length >= 4) {
          // Limit to 4 for luxury presentation box, or replace oldest
          return [...prev.slice(1), graniteId];
        }
        return [...prev, graniteId];
      }
    });
  };

  const handleOpenEnquiry = (graniteOrContext?: string) => {
    if (graniteOrContext) {
      setPrefilledGraniteName(graniteOrContext);
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreGranites = () => {
    const granitesSection = document.getElementById('granites');
    if (granitesSection) {
      granitesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0d0e] text-[#e5e3df] selection:bg-[#c5a880] selection:text-[#0c0d0e] relative overflow-x-hidden">
      
      {/* 1. Sticky Minimal Navbar */}
      <Navbar
        onOpenEnquiry={(name) => handleOpenEnquiry(name)}
        onOpenSampleKit={() => setSampleDrawerOpen(true)}
        sampleCount={selectedSamples.length}
        onOpenConsultant={() => setConsultantModalOpen(true)}
      />

      <main id="main-content">
        {/* 2. Cinematic Fullscreen Hero */}
        <Hero
          onExploreGranites={handleExploreGranites}
          onRequestQuote={() => handleOpenEnquiry()}
        />

        {/* 3. Brand Introduction (NATURE, REFINED BY CRAFTSMANSHIP) */}
        <BrandIntro />

        {/* 4. Granite Collection (Master Catalogue & Interactive Filter Grid) */}
        <GraniteCollection
          onOpenEnquiry={handleOpenEnquiry}
          selectedSamples={selectedSamples}
          onToggleSample={handleToggleSample}
        />

        {/* 5. The Signature Collection (Full-Screen Cinematic Section) */}
        <SignatureCollection
          onExploreSignature={handleExploreGranites}
          onRequestQuote={handleOpenEnquiry}
        />

        {/* 6. Why Choose Us (6 Features with Typography & Craft) */}
        <WhyChooseUs />

        {/* 7. Applications (DESIGNED FOR EXCEPTIONAL SPACES) */}
        <ApplicationsSection onOpenEnquiry={handleOpenEnquiry} />

        {/* 8. Granite + Interior Transformation (RAW STONE → CRAFTED SURFACE → LUXURY SPACE) */}
        <TransformationShowcase />

        {/* 9. Surface Finishes (SURFACE. TEXTURE. CHARACTER.) */}
        <FinishesSection />

        {/* 10. Craftsmanship Process (FROM EARTH TO EXCEPTIONAL) */}
        <CraftsmanshipProcess />

        {/* 11. Project Portfolio & Case Studies */}
        <ProjectPortfolio onOpenEnquiry={handleOpenEnquiry} />

        {/* 12. Interactive Space Visualizer & Material Studio */}
        <InteractiveVisualizer
          onOpenEnquiry={handleOpenEnquiry}
          onToggleSample={handleToggleSample}
          selectedSamples={selectedSamples}
        />

        {/* 13. Quality / Trust Statistics & Certifications */}
        <TrustAndStats />

        {/* 14. Testimonials (TRUSTED BY DESIGNERS & ARCHITECTS) */}
        <Testimonials />

        {/* 15. Instagram / Social Showcase (FOLLOW THE STONE) */}
        <InstagramShowcase />

        {/* 16. Final CTA & Comprehensive Project Enquiry Form */}
        <ContactAndEnquiry initialGraniteName={prefilledGraniteName} />
      </main>

      {/* 17. Footer */}
      <Footer />

      {/* 18. Physical Sample Kit Drawer */}
      <SampleKitDrawer
        isOpen={sampleDrawerOpen}
        onClose={() => setSampleDrawerOpen(false)}
        selectedSamples={selectedSamples}
        onRemoveSample={handleToggleSample}
        onClearSamples={() => setSelectedSamples([])}
      />

      {/* 19. AI Stone Architectural Material Advisor Modal */}
      <StoneConsultantModal
        isOpen={consultantModalOpen}
        onClose={() => setConsultantModalOpen(false)}
        onSelectGranite={(granite) => setInspectorGranite(granite)}
        onRequestQuote={(context) => handleOpenEnquiry(context)}
        onToggleSample={handleToggleSample}
        selectedSamples={selectedSamples}
      />

      {/* 20. Direct Inspector Modal if triggered from Advisor */}
      {inspectorGranite && (
        <GraniteDetailModal
          granite={inspectorGranite}
          onClose={() => setInspectorGranite(null)}
          onRequestQuote={(name) => handleOpenEnquiry(name)}
          onToggleSample={handleToggleSample}
          isSampleSelected={selectedSamples.includes(inspectorGranite.id)}
        />
      )}

    </div>
  );
}

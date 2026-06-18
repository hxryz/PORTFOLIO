import { useState, useEffect } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { ContactModal } from './components/ContactModal';
import { CustomCursor } from './components/CustomCursor';
import { SplashCursor } from './components/SplashCursor';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  const handleOpenContact = () => {
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
  };

  return (
    <div
      className={`bg-[#0C0C0C] text-[#D7E2EA] font-sans relative w-full flex flex-col items-center ${
        isLoading ? 'h-screen overflow-hidden' : 'min-h-screen'
      }`}
      style={{ overflowX: 'clip' }}
    >
      {/* 0. Preloader */}
      <Preloader onComplete={() => setIsLoading(false)} />

      {/* Custom Animated Pointer */}
      <CustomCursor />
      <SplashCursor />

      {/* 1. Hero Section */}
      <HeroSection onContactClick={handleOpenContact} />

      {/* 2. Marquee Section */}
      <MarqueeSection />

      {/* 3. About Section */}
      <AboutSection onContactClick={handleOpenContact} />

      {/* 4. Services Section */}
      <ServicesSection />

      {/* 5. Projects Section */}
      <ProjectsSection />

      {/* 6. Contact Section */}
      <ContactSection onContactClick={handleOpenContact} />

      {/* 7. Footer Section */}
      <Footer />

      {/* Contact Modal Layer */}
      <ContactModal isOpen={isContactOpen} onClose={handleCloseContact} />
    </div>
  );
}


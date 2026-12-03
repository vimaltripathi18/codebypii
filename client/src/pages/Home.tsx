import { useEffect } from 'react';
import PageTransition from '@/components/PageTransition';
import HeroSection from '@/sections/HeroSection';
import SelectedWork from '@/sections/SelectedWork';
import ServicesSection from '@/sections/ServicesSection';
import ProcessSection from '@/sections/ProcessSection';
import AboutSection from '@/sections/AboutSection';
import ContactCTA from '@/sections/ContactCTA';
import TestimonialsSection from '@/sections/TestimonialsSection';

export default function Home() {
  useEffect(() => {
    document.title = 'CodeByPii — Digital Agency';
  }, []);

  return (
    <PageTransition>
      <HeroSection />
      <SelectedWork />
      <ServicesSection />
      <ProcessSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactCTA />
    </PageTransition>
  );
}

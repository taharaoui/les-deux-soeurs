import FloatingPetals from '@/components/animations/FloatingPetals';
import Header from '@/components/ui/Header';
import HeroSection from '@/components/sections/HeroSection';
import TrustBadges from '@/components/sections/TrustBadges';
import CollectionsSection from '@/components/sections/CollectionsSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import ProcessRoadmap from '@/components/sections/ProcessRoadmap';
import SocialProof from '@/components/sections/SocialProof';
import FAQSection from '@/components/sections/FAQSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Background Effects */}
      <FloatingPetals />

      {/* Header */}
      <Header />

      {/* Sections */}
      <HeroSection />
      <TrustBadges />
      <CollectionsSection />
      <WhyUsSection />
      <ProcessRoadmap />
      <SocialProof />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

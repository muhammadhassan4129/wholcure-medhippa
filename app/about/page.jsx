import AboutHero from '../src//components/about/AboutHero';
import OurStory from '../src/components/about/OurStory';
import MissionVision from '../src/components/about/MissionVision';
import CoreValues from '../src/components/about/CoreValues';
import LocationSection from '../src/components/about/LocationSection';
import CtaSection from '../src/components/about/CtaSection';

export const metadata = {
  title: 'About | WholCure MedHIPPA — Our Story, Mission & Team',
  description: 'Learn about WholCure MedHIPPA — 5+ years of medical billing expertise in Karachi. Our mission is to maximize healthcare revenue through precision billing and RCM.'
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <CoreValues />
      <LocationSection />
      <CtaSection />
    </main>
  );
}
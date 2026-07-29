import ServicesHero from '../src/components/services/ServicesHero';
import CoreServices from '../src/components/services/CoreServices';
import PainPointsSection from '../src/components/services/PainPointsSection';
import SpecialtiesSection from '../src/components/services/SpecialtiesSection';
import CtaSection from '../src/components/services/CtaSection';

export const metadata = {
  title: 'Services | WholCure MedHIPPA — Medical Billing & RCM Solutions',
  description: 'Comprehensive medical billing and revenue cycle management.',
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <CoreServices />
      <PainPointsSection />
      <SpecialtiesSection />
      <CtaSection />
    </>
  );
}
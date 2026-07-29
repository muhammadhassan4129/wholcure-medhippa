import React from 'react';
import TechnologyHero from '../src/components/technology/TechnologyHero';
import PlatformMastery from '../src/components/technology/PlatformMastery';
import IntegrationVisual from '../src/components/technology/IntegrationVisual';
import WhyTechMatters from '../src/components/technology/WhyTechMatters';
import PlatformCheckCTA from '../src/components/technology/PlatformCheckCTA';

export default function TechnologyPage() {
  return (
    <main>
      <TechnologyHero />
      <PlatformMastery />
      <IntegrationVisual />
      <WhyTechMatters />
      <PlatformCheckCTA />
    </main>
  );
}
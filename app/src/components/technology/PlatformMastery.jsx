import React from 'react';
import PlatformCard from './PlatformCard';

const primaryPlatforms = [
  { id: 'ecw', icon: '🏥', name: 'eClinicalWorks', type: 'EHR / PM', expertiseLevel: '98' },
  { id: 'athena', icon: '🔵', name: 'Athena', type: 'EHR / RCM', expertiseLevel: '95' },
  { id: 'tebra', icon: '💎', name: 'Tebra', type: 'EHR / PM / Billing', expertiseLevel: '94' },
  { id: 'kareo', icon: '🟢', name: 'Kareo', type: 'PM / Billing', expertiseLevel: '96' },
  { id: 'openpm', icon: '🌐', name: 'Open PM', type: 'Practice Management', expertiseLevel: '90' },
  { id: 'nextgen', icon: '🔷', name: 'Next Gen', type: 'EHR / PM', expertiseLevel: '92' },
  { id: 'advancedmd', icon: '⚡', name: 'Advanced MD', type: 'PM / Billing', expertiseLevel: '91' },
  { id: 'talkehr', icon: '💬', name: 'TalkEHR', type: 'EHR / PM', expertiseLevel: '88' }
];

const additionalPlatforms = [
  { id: 'collaborate', icon: '🤝', name: 'Collaborate MD', type: 'Billing Platform' },
  { id: 'ica', icon: '🧠', name: 'ICA Notes+', type: 'Behavioral Health' },
  { id: 'ezclaim', icon: '📊', name: 'Ez-Claim', type: 'Medical Billing' },
  { id: 'chirofusion', icon: '🦴', name: 'ChiroFusion', type: 'Chiropractic EHR' },
  { id: 'prognosis', icon: '📈', name: 'Prognosis', type: 'PM Platform' },
  { id: 'healthfusion', icon: '🌊', name: 'Health Fusion', type: 'Cloud-Based EHR' },
  { id: 'websoft', icon: '🌐', name: 'Websoft', type: 'PM System' }
];

export default function PlatformMastery() {
  const delayClasses = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];

  return (
    <section className="section" aria-label="Platform expertise">
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal">
          <div className="section-label">
            <i className="fas fa-grid-2" aria-hidden="true"></i> Platform Expertise
          </div>
          <h2>Every Major <span className="gradient-text">EHR & Billing</span> Platform</h2>
          <p>We don't ask you to change your system — we become experts in yours. Our team is trained and proficient across all leading medical software platforms.</p>
        </div>

        {/* Primary Platforms Section */}
        <div className="tech-section">
          <div className="tech-category-header reveal">
            <div className="tech-category-icon" style={{ background: 'rgba(10,132,255,0.12)', border: '1px solid rgba(10,132,255,0.2)' }}>
              ⭐
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem' }}>Primary Platforms</h3>
              <p style={{ fontSize: '0.88rem', margin: 0 }}>Our most-used and deeply specialized systems</p>
            </div>
          </div>

          <div className="platforms-grid">
            {primaryPlatforms.map((platform, index) => (
              <PlatformCard 
                key={platform.id} 
                platform={platform} 
                delayClass={delayClasses[index % 4]} 
              />
            ))}
          </div>
        </div>

        {/* Additional Platforms Section */}
        <div className="tech-section">
          <div className="tech-category-header reveal">
            <div className="tech-category-icon" style={{ background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.2)' }}>
              🔧
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem' }}>Additional Platforms</h3>
              <p style={{ fontSize: '0.88rem', margin: 0 }}>Specialty and extended software proficiency</p>
            </div>
          </div>

          <div className="platforms-grid">
            {additionalPlatforms.map((platform, index) => (
              <PlatformCard 
                key={platform.id} 
                platform={platform} 
                delayClass={delayClasses[index % 4]} 
                isAdditional={true}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
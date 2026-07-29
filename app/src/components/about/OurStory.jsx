'use client';

import React from 'react';

export default function OurStory() {
  const storyPoints = [
    {
      year: 'Year 1-2',
      title: 'Freelance Foundation',
      desc: 'Started as specialist medical billing consultants, building expertise across multiple EHR platforms and payer types.'
    },
    {
      year: 'Year 3',
      title: 'Team Expansion',
      desc: 'Grew to a full team of certified coders, AR specialists, and credentialing experts. Established our QA framework.'
    },
    {
      year: 'Year 4',
      title: 'HIPAA Compliance Framework',
      desc: 'Built comprehensive HIPAA and HITECH compliance infrastructure. Launched our AR recovery specialty service.'
    },
    {
      year: 'Year 5+',
      title: 'WholCure MedHIPPA',
      desc: 'Rebranded as a premium healthcare billing partner. Achieved 90% AR recovery rate. Expanded to 15+ platform proficiencies.'
    }
  ];

  const statsList = [
    { count: '5', suffix: '+', initial: '0+', label: 'Years Experience' },
    { count: '90', suffix: '%', initial: '0%', label: 'AR Recovery Rate' },
    { count: '15', suffix: '+', initial: '0+', label: 'Software Platforms' },
    { count: '100', suffix: '%', initial: '0%', label: 'HIPAA Compliant' }
  ];

  return (
    <section className="section" aria-label="Our story">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          <div className="reveal">
            <div className="section-label"><i className="fas fa-book-open" aria-hidden="true"></i> Our Journey</div>
            <h2 style={{ margin: '1rem 0 1.5rem' }}>From Freelance Expert<br />to <span className="gradient-text">Healthcare Partner</span></h2>
            <p style={{ marginBottom: '1rem' }}>
              WholCure MedHIPPA grew from a freelance medical billing practice into a full-service revenue cycle management firm serving healthcare providers across specialties. Our founders began with a simple conviction: healthcare providers spend too much time fighting billing battles and not enough time delivering care.
            </p>
            <p>
              Over five years, we've built a team of certified coders, billing specialists, credentialing experts, and compliance officers — all united by a commitment to accuracy, transparency, and results.
            </p>

            <div style={{ marginTop: '2rem' }}>
              <div className="story-timeline">
                {storyPoints.map((pt, idx) => (
                  <div key={idx} className="story-point">
                    <div className="story-year">{pt.year}</div>
                    <h4>{pt.title}</h4>
                    <p>{pt.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal reveal-delay-2">
            <div className="stats-showcase">
              {statsList.map((st, idx) => (
                <div key={idx} className="stat-showcase-item">
                  <div 
                    className="stat-showcase-num" 
                    data-count={st.count} 
                    data-suffix={st.suffix}
                  >
                    {st.initial}
                  </div>
                  <div className="stat-showcase-label">{st.label}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '2rem', padding: '2rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.15)' }}>
              <h4 style={{ color: 'var(--accent)', marginBottom: '0.8rem' }}>🌟 Our Promise</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
                "We treat every practice as a long-term partner. Your success is our success. We don't just submit claims — we manage your entire revenue story with the transparency, accountability, and expertise it deserves."
              </p>
              <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>WholCure MedHIPPA Team</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Karachi, Pakistan</div>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <div className="trust-row">
                <div className="trust-badge"><i className="fas fa-shield-halved"></i> HIPAA Secure</div>
                <div className="trust-badge"><i className="fas fa-chart-line"></i> 90% AR</div>
                <div className="trust-badge"><i className="fas fa-star"></i> 5+ Years</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
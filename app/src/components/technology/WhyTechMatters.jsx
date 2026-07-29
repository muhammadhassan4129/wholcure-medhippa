import React from 'react';

const benefits = [
  {
    icon: '🎯',
    title: 'Platform-Native Accuracy',
    description: 'Working natively in your system means we catch errors that outsiders miss — we know every field, every workflow, every quirk.',
    delay: ''
  },
  {
    icon: '⚡',
    title: 'Faster Processing',
    description: 'No learning curve means faster turnaround. Claims submitted the same day, payments posted daily, reports ready on demand.',
    delay: 'reveal-delay-1'
  },
  {
    icon: '🔗',
    title: 'Zero Migration Risk',
    description: 'Keep your current EHR and workflow. We adapt to your system — not the other way around. No disruptions, no downtime.',
    delay: 'reveal-delay-2'
  },
  {
    icon: '📊',
    title: 'Real-Time Reporting',
    description: 'Dashboard access to your billing performance, AR aging, denial rates, and collection trends — right inside your existing platform.',
    delay: 'reveal-delay-3'
  }
];

export default function WhyTechMatters() {
  return (
    <section className="section" aria-label="Technology benefits">
      <div className="container">
        {/* Header */}
        <div className="section-header reveal">
          <div className="section-label">
            <i className="fas fa-microchip" aria-hidden="true"></i> Why It Matters
          </div>
          <h2>
            Technology-Driven <span className="gradient-text">Billing Precision</span>
          </h2>
          <p>
            Deep platform expertise translates directly into fewer errors, faster reimbursements, and more collected revenue.
          </p>
        </div>

        {/* Benefits Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {benefits.map((benefit, idx) => (
            <div key={idx} className={`glass-card reveal ${benefit.delay}`} style={{ padding: '2rem' }}>
              <div style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>{benefit.icon}</div>
              <h4 style={{ marginBottom: '0.6rem' }}>{benefit.title}</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
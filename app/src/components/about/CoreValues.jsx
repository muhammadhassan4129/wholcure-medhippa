'use client';

import React from 'react';

export default function CoreValues() {
  const coreValues = [
    {
      icon: '🎯',
      title: 'Accuracy First',
      desc: 'We never rush at the expense of accuracy. Every claim is reviewed, verified, and submitted correctly the first time.'
    },
    {
      icon: '🔍',
      title: 'Radical Transparency',
      desc: 'No hidden fees. No vague reports. Full visibility into your billing operations, collections, and performance at all times.'
    },
    {
      icon: '🤝',
      title: 'Partnership Over Transaction',
      desc: 'We invest in understanding your practice deeply. Your success is the only measure of our success.'
    },
    {
      icon: '🔐',
      title: 'Uncompromising Compliance',
      desc: 'HIPAA and HITECH compliance is non-negotiable. We maintain the highest standards because your patients\' trust depends on it.'
    },
    {
      icon: '📈',
      title: 'Results-Driven',
      desc: 'We measure ourselves by your outcomes — collections, recovery rate, denial reduction. Numbers don\'t lie.'
    },
    {
      icon: '🌱',
      title: 'Continuous Growth',
      desc: 'Healthcare billing evolves constantly. Our team trains continuously to stay ahead of payer changes, coding updates, and compliance requirements.'
    }
  ];

  return (
    <section className="section" aria-label="Company values">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label"><i className="fas fa-heart" aria-hidden="true"></i> Core Values</div>
          <h2>What We <span className="gradient-text">Stand For</span></h2>
          <p>The principles that guide every decision, every claim, and every client interaction at WholCure MedHIPPA.</p>
        </div>

        <div className="values-grid">
          {coreValues.map((val, idx) => (
            <div key={idx} className="value-card reveal">
              <span className="value-icon">{val.icon}</span>
              <h4 style={{ marginBottom: '0.5rem' }}>{val.title}</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
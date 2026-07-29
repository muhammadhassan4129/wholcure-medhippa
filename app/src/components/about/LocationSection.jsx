'use client';

import React from 'react';

export default function LocationSection() {
  const highlights = [
    { icon: '🌍', title: 'Global Reach', desc: 'US, UK, Canada, UAE' },
    { icon: '⏰', title: '24-Hour Turnaround', desc: 'Claims submitted daily' },
    { icon: '💬', title: 'English Fluency', desc: 'Seamless communication' },
    { icon: '💰', title: 'Cost Efficient', desc: 'Premium quality, fair pricing' }
  ];

  return (
    <section className="section" style={{ background: 'linear-gradient(to bottom, #071428, var(--bg-dark))' }} aria-label="Our location">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div className="reveal">
            <div className="section-label"><i className="fas fa-map-marker-alt" aria-hidden="true"></i> Karachi, Pakistan</div>
            <h2 style={{ margin: '1rem 0' }}>Global Expertise,<br /><span className="gradient-text">Local Dedication</span></h2>
            <p style={{ marginBottom: '1.2rem' }}>
              Based in Karachi — Pakistan's commercial capital — WholCure MedHIPPA serves healthcare providers across the US, UK, Canada, and beyond. Our location enables cost-effective services without compromising quality.
            </p>
            <p style={{ marginBottom: '2rem' }}>
              With a highly educated, English-proficient team trained specifically in US healthcare billing regulations, we deliver premium RCM services at competitive rates.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {highlights.map((item, idx) => (
                <div key={idx} className="glass-card" style={{ padding: '1.2rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>{item.icon}</div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal reveal-delay-2">
            <div style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', background: 'var(--bg-card)', border: '1px solid var(--glass-border)', textAlign: 'center' }} data-tilt>
              <div style={{ fontSize: '5rem', marginBottom: '1.5rem' }}>🌟</div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '1rem' }}>
                Solutions That<br /><span className="gradient-text">Grow Your World</span>
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Our tagline isn't just words. Every service we provide is designed to expand your practice's financial capacity and operational excellence.
              </p>
              <div className="trust-badge" style={{ margin: '0 auto', display: 'table' }}>
                <i className="fas fa-map-marker-alt"></i> Karachi, Pakistan
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import React from 'react';
// Next.js use kar rahe hon to 'next/link' import kar sakte hain, warna react-router-dom ka Link component
// import { Link } from 'react-router-dom';

export default function PlatformCheckCTA() {
  return (
    <section className="cta-section" aria-label="Call to action">
      <div className="container">
        <div className="cta-box reveal">
          <div 
            className="bg-radial" 
            style={{ 
              width: '500px', 
              height: '500px', 
              background: 'radial-gradient(circle, rgba(0,212,170,0.15) 0%, transparent 70%)', 
              top: '-100px', 
              right: '-100px' 
            }} 
            aria-hidden="true"
          ></div>
          
          <div className="section-label" style={{ margin: '0 auto 1.2rem', display: 'table' }}>
            <i className="fas fa-laptop-code" aria-hidden="true"></i> Platform Check
          </div>
          
          <h2>
            Using a Different <span className="gradient-text">Platform?</span>
          </h2>
          
          <p style={{ maxWidth: '540px', margin: '1rem auto 2.5rem' }}>
            Don't see your system listed? Contact us — our team is constantly expanding its platform expertise. If you use it, we can learn it.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/contact" className="btn btn-primary">
              <i className="fas fa-comments" aria-hidden="true"></i>
              Ask About Your Platform
            </a>
            <a href="/compliance" className="btn btn-outline">
              <i className="fas fa-shield-halved" aria-hidden="true"></i>
              HIPAA Compliance
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
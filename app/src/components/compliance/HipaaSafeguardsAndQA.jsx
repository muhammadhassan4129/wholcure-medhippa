'use client';

import React, { useEffect, useRef } from 'react';

export default function HipaaSafeguardsAndQA() {
  const containerRef = useRef(null);

  const timelineItems = [
    { title: '🔑 Access Management', text: 'Unique user credentials for every team member. Zero shared logins. Full audit trail of who accessed what and when.' },
    { title: '🔐 Encryption at Rest & Transit', text: 'All PHI is encrypted using AES-256 at rest. All data transfers use TLS 1.3 secure protocols.' },
    { title: '📋 Business Associate Agreements', text: 'Formal BAA executed with every client. Clear contractual obligations for PHI handling and breach notification.' },
    { title: '🚨 Incident Response Plan', text: 'Documented breach response procedures. 60-day notification compliance for covered entities and business associates.' },
    { title: '📊 Risk Assessment', text: 'Annual HIPAA risk assessments to identify, assess, and mitigate potential vulnerabilities in our processes.' }
  ];

  const qaSteps = [
    { icon: '📝', title: 'Charge Entry QA', desc: 'Every charge verified against clinical notes before claim creation.' },
    { icon: '🔬', title: 'Coding Review', desc: 'Certified coder double-check on complex or high-value claims.' },
    { icon: '🧹', title: 'Claim Scrubbing', desc: 'Automated + manual scrubbing catches payer-specific edit failures.' },
    { icon: '📤', title: 'Submission Audit', desc: 'Final review before batch submission to clearinghouse.' },
    { icon: '📊', title: 'Post-Payment Review', desc: 'EOB analysis to catch underpayments and identify patterns.' },
    { icon: '📈', title: 'Monthly Audit Report', desc: 'Comprehensive accuracy and compliance report delivered monthly.' }
  ];

  // Component mount hone par data-width ko width inline style mein convert karega
  useEffect(() => {
    if (containerRef.current) {
      const fills = containerRef.current.querySelectorAll('.progress-fill');
      fills.forEach((fill) => {
        const widthVal = fill.getAttribute('data-width');
        if (widthVal) {
          fill.style.width = `${widthVal}%`;
        }
      });
    }
  }, []);

  return (
    <section className="section" style={{ background: 'linear-gradient(to bottom, var(--bg-dark), #071428)' }} aria-label="HIPAA compliance process">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          
          {/* Left Side: Timeline */}
          <div>
            <div className="section-label reveal"><i className="fas fa-shield-halved" aria-hidden="true"></i> HIPAA Safeguards</div>
            <h2 className="reveal" style={{ margin: '1rem 0 1.5rem' }}>
              How We Protect<br /><span className="gradient-text">Your Patient Data</span>
            </h2>
            <p className="reveal" style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
              Our multi-layered HIPAA compliance framework protects PHI at every touchpoint — from initial data entry to final payment posting.
            </p>

            <div className="hipaa-timeline reveal">
              {timelineItems.map((item, idx) => (
                <div key={idx} className="timeline-item">
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: QA Steps & Commitment */}
          <div className="reveal reveal-delay-2" ref={containerRef}>
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.3rem' }}>Quality Assurance in Action</h3>

            <div className="qa-steps">
              {qaSteps.map((step, idx) => (
                <div key={idx} className="qa-step">
                  <div className="qa-step-icon">{step.icon}</div>
                  <h4 style={{ fontSize: '0.95rem' }}>{step.title}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>{step.desc}</p>
                </div>
              ))}
            </div>

            {/* Quality Commitment Box */}
            <div style={{ marginTop: '2rem', padding: '1.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,212,170,0.07)', border: '1px solid rgba(0,212,170,0.2)' }}>
              <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem', fontSize: '1rem' }}>Our Quality Commitment</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                We maintain a &lt;1% error rate across all claim submissions. Our QA process is the foundation of our industry-leading results and the trust our clients place in us.
              </p>
              
              {/* EXACT SAME HTML/CLASSES AS ABOUT SECTION */}
              <div style={{ marginTop: '1rem' }}>
                <div className="progress-bar-wrap">
                  <div className="progress-label"><span>Claim Accuracy Rate</span><span>99.2%</span></div>
                  <div className="progress-track"><div className="progress-fill" data-width="99.2"></div></div>
                </div>
                <div className="progress-bar-wrap">
                  <div className="progress-label"><span>HIPAA Compliance Score</span><span>100%</span></div>
                  <div className="progress-track"><div className="progress-fill" data-width="100"></div></div>
                </div>
                <div className="progress-bar-wrap">
                  <div className="progress-label"><span>Staff Training Completion</span><span>100%</span></div>
                  <div className="progress-track"><div className="progress-fill" data-width="100"></div></div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
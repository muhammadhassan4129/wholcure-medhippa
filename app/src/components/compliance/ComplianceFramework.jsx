import React from "react";

export default function ComplianceFramework() {
  const certs = [
    {
      icon: '🛡️',
      name: 'HIPAA',
      color: 'var(--accent)',
      bg: 'rgba(0,212,170,0.05)',
      border: 'rgba(0,212,170,0.2)',
      delayClass: '',
      desc: 'Health Insurance Portability & Accountability Act — Full compliance with Privacy, Security & Breach Notification Rules.'
    },
    {
      icon: '🔐',
      name: 'HITECH',
      color: 'var(--primary)',
      bg: 'rgba(10,132,255,0.05)',
      border: 'rgba(10,132,255,0.2)',
      delayClass: 'reveal-delay-1',
      desc: 'Health Information Technology for Economic & Clinical Health Act — Advanced EHR security and breach protocols.'
    },
    {
      icon: '✅',
      name: 'ARRA',
      color: 'var(--yellow)',
      bg: 'rgba(255,214,10,0.05)',
      border: 'rgba(255,214,10,0.2)',
      delayClass: 'reveal-delay-2',
      desc: 'American Recovery & Reinvestment Act — Compliant with all financial incentive and data protection requirements.'
    },
    {
      icon: '📋',
      name: 'CMS Standards',
      color: 'var(--red)',
      bg: 'rgba(255,60,92,0.05)',
      border: 'rgba(255,60,92,0.2)',
      delayClass: 'reveal-delay-3',
      desc: 'Strict adherence to Centers for Medicare & Medicaid Services billing and documentation guidelines.'
    }
  ];

  const pillars = [
    {
      icon: '🔒',
      iconBg: 'rgba(0,212,170,0.1)',
      iconBorder: 'rgba(0,212,170,0.2)',
      title: 'Data Privacy & Security',
      delayClass: '',
      desc: 'Every piece of patient health information (PHI) is handled under strict HIPAA Privacy and Security Rule protocols. Access is role-based, encrypted, and logged.',
      list: [
        'End-to-end data encryption',
        'Role-based access controls (RBAC)',
        'Audit logs for all PHI access',
        'Secure data transfer protocols'
      ]
    },
    {
      icon: '📚',
      iconBg: 'rgba(10,132,255,0.1)',
      iconBorder: 'rgba(10,132,255,0.2)',
      title: 'Continuous Staff Training',
      delayClass: 'reveal-delay-1',
      desc: 'Our entire team undergoes regular HIPAA compliance training, payer-specific education, and coding updates to stay current with industry changes.',
      list: [
        'Annual HIPAA certification renewals',
        'Monthly coding & billing updates',
        'Payer guideline change training',
        'Compliance incident response drills'
      ]
    },
    {
      icon: '🔍',
      iconBg: 'rgba(255,214,10,0.1)',
      iconBorder: 'rgba(255,214,10,0.2)',
      title: 'Quality Assurance Protocols',
      delayClass: 'reveal-delay-2',
      desc: 'Every claim passes through multi-level QA review before submission. Our stringent protocols catch errors before they become denials, protecting both revenue and compliance.',
      list: [
        'Pre-submission claim scrubbing',
        'Code-documentation validation',
        'Peer coding review process',
        'Monthly accuracy reporting'
      ]
    },
    {
      icon: '📊',
      iconBg: 'rgba(255,60,92,0.1)',
      iconBorder: 'rgba(255,60,92,0.2)',
      title: 'Transparent Reporting',
      delayClass: 'reveal-delay-3',
      desc: 'Complete transparency in every aspect of billing operations. You always know what\'s happening with your revenue, your data, and your compliance status.',
      list: [
        'Monthly compliance status reports',
        'Real-time billing dashboards',
        'Denial & appeal tracking',
        'Audit-ready documentation'
      ]
    }
  ];

  return (
    <section className="section" aria-label="Compliance certifications">
      <div className="container">
        {/* Certifications Header */}
        <div className="section-header reveal">
          <div className="section-label">
            <i className="fas fa-certificate" aria-hidden="true"></i> Standards
          </div>
          <h2>Our <span className="gradient-text">Compliance</span> Framework</h2>
          <p>We operate under strict adherence to all major healthcare data and billing regulatory standards.</p>
        </div>

        {/* Certifications Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          {certs.map((cert, idx) => (
            <div 
              key={idx} 
              className={`cert-badge-large glass-card reveal ${cert.delayClass}`} 
              style={{ background: cert.bg, borderColor: cert.border }}
            >
              <div className="cert-icon-big">{cert.icon}</div>
              <div className="cert-name" style={{ color: cert.color }}>{cert.name}</div>
              <div className="cert-desc">{cert.desc}</div>
            </div>
          ))}
        </div>

        {/* Core Pillars Header */}
        <div className="section-header reveal" style={{ marginTop: '3rem' }}>
          <div className="section-label">
            <i className="fas fa-columns" aria-hidden="true"></i> Core Pillars
          </div>
          <h2>The <span className="gradient-text">4 Pillars</span> of Our Compliance Program</h2>
        </div>

        {/* Pillars Grid */}
        <div className="compliance-pillars">
          {pillars.map((pillar, idx) => (
            <div key={idx} className={`pillar-card reveal ${pillar.delayClass}`}>
              <div className="pillar-icon" style={{ background: pillar.iconBg, border: `1px solid ${pillar.iconBorder}` }}>
                {pillar.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.7rem' }}>{pillar.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                {pillar.desc}
              </p>
              <ul className="feature-list">
                {pillar.list.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <span className="check"><i className="fas fa-check"></i></span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
import ServiceCard from './ServiceCard';

const coreServices = [
  {
    id: 'rcm-card',
    icon: '💼',
    title: 'Revenue Cycle Management (RCM)',
    description: 'We manage your entire revenue cycle from the moment a patient schedules an appointment to the final dollar collected. Our end-to-end RCM service eliminates revenue leakage and ensures maximum reimbursement.',
    tag: 'Core Service',
    tagColor: 'primary',
    bgStyle: { background: 'rgba(10,132,255,0.1)', border: '1px solid rgba(10,132,255,0.2)' },
    features: [
      'Patient registration & demographic verification',
      'Insurance eligibility & benefits verification',
      'Charge capture & fee schedule management',
      'Claims submission & payer follow-up',
      'Payment posting & reconciliation',
      'Practice management reporting'
    ]
  },
  {
    id: 'coding',
    icon: '🔬',
    title: 'Medical Coding',
    description: 'Accurate ICD-10, CPT, and HCPCS coding is the foundation of a clean claim. Our certified coders eliminate the errors that cause denials, delays, and compliance risks across all medical specialties.',
    tag: 'High Accuracy',
    tagColor: 'accent',
    bgStyle: { background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.2)' },
    features: [
      'ICD-10-CM diagnosis coding',
      'CPT & HCPCS procedure coding',
      'Modifier application & compliance',
      'Multi-specialty coding expertise',
      'Coding audits & education',
      'Payer-specific guideline adherence'
    ]
  },
  {
    id: 'ar',
    icon: '📈',
    title: 'AR Recovery Services',
    description: 'Our flagship AR recovery service achieves a consistent 90% recovery rate on aged claims — including those other firms have given up on. We combine systematic follow-up with deep payer expertise to collect every dollar owed.',
    tag: '90% Recovery Rate',
    tagColor: 'red',
    bgStyle: { background: 'rgba(255,60,92,0.1)', border: '1px solid rgba(255,60,92,0.2)' },
    features: [
      'Aged claim analysis & stratification',
      'Systematic payer follow-up',
      'Appeal writing & submission',
      'Underpayment identification',
      'Collections coordination',
      '90% proven recovery rate'
    ]
  },
  {
    id: 'denial',
    icon: '🚫',
    title: 'Denial Management',
    description: "Claim denials are more than a nuisance — they're a revenue drain. We identify root causes, resolve current denials, and implement preventive measures to stop the pattern before it starts.",
    tag: 'Preventive Focus',
    tagColor: 'yellow',
    bgStyle: { background: 'rgba(255,214,10,0.1)', border: '1px solid rgba(255,214,10,0.2)' },
    features: [
      'Root-cause denial analysis',
      'Denial categorization & tracking',
      'Appeal writing (first & second level)',
      'Peer-to-peer review coordination',
      'Workflow correction & prevention',
      'Denial trend reporting'
    ]
  },
  {
    id: 'eligibility',
    icon: '✅',
    title: 'Eligibility Verification',
    description: "Prevent front-end denials with real-time insurance eligibility verification. We confirm patient coverage and benefits before every visit, eliminating surprises for both your practice and patients.",
    tag: 'Real-Time',
    tagColor: 'primary',
    bgStyle: { background: 'rgba(10,132,255,0.1)', border: '1px solid rgba(10,132,255,0.2)' },
    features: [
      'Real-time eligibility checks',
      'Benefits verification (in/out-of-network)',
      'Deductible & copay confirmation',
      'Pre-authorization management',
      'Referral verification',
      'Patient financial counseling support'
    ]
  },
  {
    id: 'credentialing',
    icon: '📋',
    title: 'Medical Credentialing',
    description: "Proper credentialing is essential to getting paid. Our credentialing team manages provider enrollment with insurance payers and hospitals across multiple states, ensuring you're billable from day one.",
    tag: 'Real-Time',
    tagColor: 'accent',
     bgStyle: { background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.2)' },
    features: [
      'Initial provider enrollment',
      'Re-credentialing & maintenance',
      'CAQH profile management',
      'Hospital privileging',
      'Multi-state licensing',
      'NPI, DEA, state license tracking'
    ]
  },
  {
    id: 'auditing',
    icon: '🔍',
    title: 'Medical Auditing',
    description: "Proactive billing audits protect your practice from compliance risks and identify revenue opportunities you may be missing. Our auditors review your records against current payer guidelines and CMS standards.",
    tag: 'Real-Time',
    tagColor: 'red',
    bgStyle: { background: 'rgba(255,60,92,0.1)', border: '1px solid rgba(255,60,92,0.2)' },
    features: [
      'Pre- and post-payment claim audits',
      'Coding accuracy reviews',
      'Documentation adequacy assessment',
      'Compliance risk identification',
      'Remediation planning',
      'Staff education & training support'
    ]
  },
  {
    id: 'patient',
    icon: '🌱',
    title: 'Patient Growth Marketing',
    description: "Beyond billing — we help healthcare practices grow their patient base with targeted, compliant marketing strategies. From local SEO to patient retention programs, we drive sustainable practice growth.",
    tag: 'Real-Time',
    tagColor: 'yellow',
    bgStyle: { background: 'rgba(255,214,10,0.1)', border: '1px solid rgba(255,214,10,0.2)' },
    features: [
      'Local healthcare SEO optimization',
      'Google Business Profile management',
      'Patient review generation',
      'Appointment reminder campaigns',
      'Patient retention strategies',
      'HIPAA-compliant marketing'
    ]
  }
];

export default function CoreServices() {
  const delayClasses = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];

  return (
    <section className="section" id="rcm" aria-label="Core services">
      <div className="container">
        {/* Header reveal */}
        <div className="section-header reveal">
          <div className="section-label">
            <i className="fas fa-layer-group" aria-hidden="true"></i> Core Offerings
          </div>
          <h2>Complete <span className="gradient-text">Revenue Cycle</span> Management</h2>
          <p>Every service you need to operate a financially healthy medical practice.</p>
        </div>

        {/* Cards Grid */}
        <div className="services-full-grid">
          {coreServices.map((service, index) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              delayClass={delayClasses[index % 4]} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
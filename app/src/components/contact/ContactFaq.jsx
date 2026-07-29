'use client';

import React, { useState } from 'react';

export default function ContactFaq() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: 'How quickly can you start managing our billing?',
      a: 'Most practices are onboarded within 5-7 business days. We handle the entire setup — accessing your EHR system, reviewing your fee schedule, and learning your workflows — before submitting the first claim. We work quickly so you don\'t lose any billing days during transition.'
    },
    {
      q: 'How does your AR Recovery service work?',
      a: 'We analyze your entire AR aging report, stratify claims by payer and age, and develop a systematic follow-up plan. Our team contacts payers, files appeals, and pursues every recoverable dollar. We achieve a 90% recovery rate because we don\'t give up on claims others consider uncollectable. You pay nothing until we collect.'
    },
    {
      q: 'Is our patient data safe with WholCure MedHIPPA?',
      a: 'Absolutely. We maintain full HIPAA and HITECH compliance. All data is encrypted at rest and in transit. We execute a Business Associate Agreement (BAA) with every client, have documented incident response procedures, and conduct annual risk assessments. Your patient data is protected at every level.'
    },
    {
      q: 'Do I need to change my EHR or billing software?',
      a: 'No. We work natively inside your existing platform. Whether you use eClinicalWorks, Athena, Kareo, Tebra, NextGen, AdvancedMD, or any of our 15+ supported systems, we adapt to your workflow — not the other way around. Zero disruption to your operations.'
    },
    {
      q: 'What is your fee structure?',
      a: 'We typically charge a percentage of collections — meaning we only make money when you make money. The exact percentage depends on your specialty, claim volume, and services required. There are no hidden fees, setup charges, or long-term lock-in contracts. Contact us for a customized quote based on your practice.'
    },
    {
      q: 'Do you handle multi-state credentialing?',
      a: 'Yes. Our credentialing team manages provider enrollment across multiple states and with all major payer types including Medicare, Medicaid, and commercial insurers. We handle everything from initial applications to re-credentialing, CAQH management, and NPI maintenance.'
    },
    {
      q: 'How do I get reports on my billing performance?',
      a: 'You receive comprehensive monthly practice management reports covering collections, denial rates, AR aging, clean claim rate, and key financial metrics. We also provide real-time dashboard access inside your existing EHR/PM system so you can check performance at any time. Transparency is a core promise.'
    }
  ];

  return (
    <section className="section" style={{ background: 'linear-gradient(to bottom,var(--bg-dark),#071428)' }} aria-label="Frequently asked questions">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label"><i className="fas fa-question-circle" aria-hidden="true"></i> FAQ</div>
          <h2>Frequently Asked <span className="gradient-text">Questions</span></h2>
          <p>Everything you need to know before partnering with WholCure MedHIPPA.</p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto' }} className="reveal">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openFaq === index ? 'open' : ''}`}>
              <div 
                className="faq-question" 
                tabIndex={0} 
                role="button" 
                aria-expanded={openFaq === index}
                onClick={() => toggleFaq(index)}
                onKeyDown={(e) => e.key === 'Enter' && toggleFaq(index)}
              >
                {faq.q}
                <i className="fas fa-chevron-down faq-icon" aria-hidden="true"></i>
              </div>
              <div className="faq-answer" role="region">
                <div className="faq-answer-inner">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
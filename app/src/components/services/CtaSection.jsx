import Link from 'next/link';

export default function CtaSection() {
  return (
    <section className="cta-section" aria-label="Call to action">
      <div className="container">
        <div className="cta-box reveal">
          <div 
            className="bg-radial" 
            style={{ 
              width: '500px', 
              height: '500px', 
              background: 'radial-gradient(circle, rgba(10,132,255,0.15) 0%, transparent 70%)', 
              top: '-100px', 
              left: '-100px' 
            }} 
            aria-hidden="true" 
          />
          <div className="section-label" style={{ margin: '0 auto 1.2rem', display: 'table' }}>
            <i className="fas fa-rocket" aria-hidden="true"></i> Get Started
          </div>
          <h2>
            Ready to Streamline Your<br />
            <span className="gradient-text">Medical Billing?</span>
          </h2>
          <p style={{ maxWidth: '520px', margin: '1rem auto 2.5rem' }}>
            Let's discuss your practice's specific needs and show you exactly how WholCure MedHIPPA can improve your revenue cycle.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-primary">
              <i className="fas fa-calendar-check" aria-hidden="true"></i>
              Free Practice Analysis
            </Link>
            <Link href="/technology" className="btn btn-outline">
              <i className="fas fa-laptop-code" aria-hidden="true"></i>
              Our Technology
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
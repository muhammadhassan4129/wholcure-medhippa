const specialties = [
  { icon: '🫀', name: 'Cardiology', delay: '' },
  { icon: '🧠', name: 'Neurology', delay: 'reveal-delay-1' },
  { icon: '🦴', name: 'Orthopedics', delay: 'reveal-delay-2' },
  { icon: '🧬', name: 'Primary Care', delay: 'reveal-delay-3' },
  { icon: '🦷', name: 'Dental', delay: '' },
  { icon: '👁️', name: 'Ophthalmology', delay: 'reveal-delay-1' },
  { icon: '🧘', name: 'Behavioral Health', delay: 'reveal-delay-2' },
  { icon: '🏃', name: 'Chiropractic', delay: 'reveal-delay-3' },
  { icon: '👶', name: 'Pediatrics', delay: '' },
  { icon: '🏥', name: 'Internal Medicine', delay: 'reveal-delay-1' },
  { icon: '🩺', name: 'Family Practice', delay: 'reveal-delay-2' },
  { icon: '💊', name: 'Oncology', delay: 'reveal-delay-3' },
];

export default function SpecialtiesSection() {
  return (
    <section className="section" aria-label="Medical specialties served">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <i className="fas fa-hospital" aria-hidden="true"></i> Specialties Served
          </div>
          <h2>Billing Expertise Across <span className="gradient-text">All Specialties</span></h2>
          <p>Our team is trained in specialty-specific billing rules, documentation requirements, and coding nuances.</p>
        </div>

        <div className="specialty-grid">
          {specialties.map((item, index) => (
            <div key={index} className={`specialty-badge reveal ${item.delay}`}>
              <span className="sp-icon">{item.icon}</span> {item.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
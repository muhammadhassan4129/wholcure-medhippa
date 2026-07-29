'use client';

import React, { useState } from 'react';

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    practice_name: '',
    specialty: '',
    service_interest: '',
    current_platform: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert('Thank you for reaching out! We will contact you within 24 hours.');
  };

  return (
    <section className="section" aria-label="Contact form and details">
      <div className="container">
        <div className="contact-layout">

          {/* FORM */}
          <div className="reveal">
            <div className="contact-form-card" data-tilt>
              <h3 style={{ marginBottom: '0.5rem' }}>Send Us a Message</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
                We respond to all inquiries within 24 hours during business days.
              </p>

              <form onSubmit={handleSubmit} aria-label="Contact form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="first-name">First Name *</label>
                    <input 
                      type="text" 
                      id="first-name" 
                      name="first_name" 
                      className="form-control" 
                      placeholder="Dr. John" 
                      required 
                      autoComplete="given-name"
                      value={formData.first_name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="last-name">Last Name *</label>
                    <input 
                      type="text" 
                      id="last-name" 
                      name="last_name" 
                      className="form-control" 
                      placeholder="Smith" 
                      required 
                      autoComplete="family-name"
                      value={formData.last_name}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    className="form-control" 
                    placeholder="doctor@practice.com" 
                    required 
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    className="form-control" 
                    placeholder="+1 (555) 000-0000" 
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="practice-name">Practice / Organization Name *</label>
                  <input 
                    type="text" 
                    id="practice-name" 
                    name="practice_name" 
                    className="form-control" 
                    placeholder="Family Medical Group" 
                    required 
                    value={formData.practice_name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="specialty">Medical Specialty</label>
                  <select 
                    id="specialty" 
                    name="specialty" 
                    className="select-control"
                    value={formData.specialty}
                    onChange={handleInputChange}
                  >
                    <option value="" disabled>Select your specialty</option>
                    <option value="Primary Care / Family Medicine">Primary Care / Family Medicine</option>
                    <option value="Internal Medicine">Internal Medicine</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Behavioral Health / Psychiatry">Behavioral Health / Psychiatry</option>
                    <option value="Chiropractic">Chiropractic</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Ophthalmology">Ophthalmology</option>
                    <option value="Oncology">Oncology</option>
                    <option value="Dental">Dental</option>
                    <option value="Other Specialty">Other Specialty</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="service-interest">Service of Interest</label>
                  <select 
                    id="service-interest" 
                    name="service_interest" 
                    className="select-control"
                    value={formData.service_interest}
                    onChange={handleInputChange}
                  >
                    <option value="" disabled>What do you need help with?</option>
                    <option value="Full Revenue Cycle Management (RCM)">Full Revenue Cycle Management (RCM)</option>
                    <option value="Medical Coding Services">Medical Coding Services</option>
                    <option value="AR Recovery">AR Recovery</option>
                    <option value="Denial Management">Denial Management</option>
                    <option value="Medical Credentialing">Medical Credentialing</option>
                    <option value="Eligibility Verification">Eligibility Verification</option>
                    <option value="Medical Auditing">Medical Auditing</option>
                    <option value="Patient Growth Marketing">Patient Growth Marketing</option>
                    <option value="Multiple Services">Multiple Services</option>
                    <option value="Not Sure – Need Consultation">Not Sure – Need Consultation</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="current-platform">Current EHR/PM Software</label>
                  <input 
                    type="text" 
                    id="current-platform" 
                    name="current_platform" 
                    className="form-control" 
                    placeholder="e.g., eClinicalWorks, Athena, Kareo..." 
                    value={formData.current_platform}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Tell Us About Your Situation *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    className="form-control" 
                    placeholder="Describe your current billing challenges, goals, practice size, monthly claims volume, etc." 
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  <i className="fas fa-paper-plane" aria-hidden="true"></i>
                  Send Message & Request Analysis
                </button>

                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '1rem', textAlign: 'center', lineHeight: '1.5' }}>
                  🔒 Your information is protected by HIPAA-compliant security. We never share your data.
                </p>
              </form>
            </div>
          </div>

          {/* INFO PANEL */}
          <div className="contact-info-panel reveal reveal-delay-2">
            <div className="contact-highlight">
              <h4 style={{ color: 'var(--primary)', marginBottom: '0.8rem' }}>🎯 Free Consultation Includes:</h4>
              <ul className="feature-list">
                <li><span className="check"><i className="fas fa-check"></i></span> Practice revenue analysis</li>
                <li><span className="check"><i className="fas fa-check"></i></span> Current billing efficiency assessment</li>
                <li><span className="check"><i className="fas fa-check"></i></span> AR recovery opportunity estimate</li>
                <li><span className="check"><i className="fas fa-check"></i></span> Custom RCM solution proposal</li>
                <li><span className="check"><i className="fas fa-check"></i></span> Pricing tailored to your volume</li>
              </ul>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon" aria-hidden="true"><i className="fas fa-envelope"></i></div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem' }}>Email Us</div>
                <a href="mailto:info@infotechsolutions.cloud" style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>info@infotechsolutions.cloud</a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon" aria-hidden="true"><i className="fas fa-phone"></i></div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem' }}>Call Us</div>
                <a href="tel:+923282296963" style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>+92 328 2296963</a>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Mon–Sat, 9AM–7PM PKT</div>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon" aria-hidden="true"><i className="fas fa-globe"></i></div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem' }}>Website</div>
                <a href="https://www.infotechsolutions.cloud" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>www.infotechsolutions.cloud</a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon" aria-hidden="true"><i className="fas fa-map-marker-alt"></i></div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem' }}>Location</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Karachi, Pakistan</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Serving healthcare providers globally</div>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-icon" aria-hidden="true"><i className="fab fa-linkedin-in"></i></div>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem' }}>LinkedIn</div>
                <a href="https://www.linkedin.com/company/infotech-solutions-company" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', fontSize: '0.88rem' }}>INFOTECH.SOLUTIONS.COMPANY</a>
              </div>
            </div>

            {/* Map Visual */}
            <div className="map-placeholder" aria-label="Karachi, Pakistan location indicator">
              <div>
                <div className="map-pin" aria-hidden="true">📍</div>
              </div>
              <div className="map-pin-label">Karachi, Pakistan</div>
            </div>

            {/* Response time promise */}
            <div style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,212,170,0.06)', border: '1px solid rgba(0,212,170,0.15)', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>⚡</div>
              <h4 style={{ color: 'var(--accent)', fontSize: '1rem', marginBottom: '0.3rem' }}>We Respond Fast</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                All inquiries answered within <strong style={{ color: 'var(--accent)' }}>24 hours</strong> during business days. Urgent matters responded to same day.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
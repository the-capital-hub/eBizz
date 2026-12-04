import React, { useState } from "react";
import {
  ArrowRight, Building2, CalendarDays, CheckCircle2, ChevronDown,
  Mail, MapPin, MessageCircle, Phone, Users
} from "lucide-react";
import "./Contact.css";

const businessTypes = [
  "Retail", "General Trading", "Manufacturing", "Projects",
  "Services", "Restaurant / Cafe", "Other"
];

const softwareOptions = [
  "General Trading ERP", "Manufacturing ERP", "Retail POS",
  "Project Services ERP", "CRM", "Accounting Software",
  "eCommerce", "Website Development", "Not Sure"
];

const initialForm = {
  fullName: "",
  mobile: "",
  email: "",
  company: "",
  businessType: "",
  software: "",
  users: "",
  requirements: "",
  goLiveDate: ""
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <main className="eb-contact">
      <section className="eb-contact-hero">
        <div className="eb-contact-hero-orbit" />
        <div className="eb-contact-container eb-contact-hero-inner">
          <div className="eb-contact-hero-copy">
            <span className="eb-contact-eyebrow"><i /> CONTACT US</span>
            <h1>Let’s Discuss Your <em>Business Requirements</em></h1>
            <p>
              Looking for the right ERP, CRM, POS Billing, or eCommerce solution
              for your business? Our team is ready to understand your requirements
              and help you choose the right software solution.
            </p>
          </div>
          <div className="eb-contact-hero-visual">
            <img
              src="/images/contact/contact-hero.webp"
              alt="Business professionals discussing software requirements"
            />
          </div>
        </div>
        <div className="eb-contact-hero-sweep" />
      </section>

      <section className="eb-contact-main eb-contact-container">
        <aside className="eb-contact-details">
          <div className="eb-contact-details-intro">
            <span className="eb-contact-details-icon"><MessageCircle size={34} /></span>
            <div>
              <h2>Get in Touch</h2>
              <p>We’re here to help you with product information, demos and business inquiries.</p>
            </div>
          </div>

          <a className="eb-contact-detail-row" href="mailto:info@ebizzsoftware.in">
            <span className="eb-contact-detail-icon"><Mail size={22} /></span>
            <span><strong>Email Us</strong><small>info@ebizzsoftware.in</small></span>
          </a>

          <div className="eb-contact-detail-row">
            <span className="eb-contact-detail-icon"><Phone size={22} /></span>
            <span>
              <strong>Call Us</strong>
              <small><a href="tel:+919916361104">+91 9916361104</a></small>
              <small><a href="tel:+919380788816">+91 9380788816</a></small>
              <small><a href="tel:+918079639437">+91 8079639437</a></small>
            </span>
          </div>

          <div className="eb-contact-detail-row eb-contact-address">
            <span className="eb-contact-detail-icon"><MapPin size={22} /></span>
            <span>
              <strong>Bengaluru Office</strong>
              <small>
                C/o, PRI Works, 883, 2nd Floor, Chinmayee Arcade, 10th A East
                Cross Road, Nataraj Layout, RBI Layout, JP Nagar 7th Phase,
                Bengaluru, Karnataka 560078.
              </small>
            </span>
          </div>

          <div className="eb-contact-other-locations">
            <Building2 size={22} />
            <p><strong>Other locations:</strong> Salem and Mysore.</p>
          </div>
        </aside>

        <section className="eb-contact-form-panel">
          <div className="eb-contact-form-heading">
            <span className="eb-contact-section-mark" />
            <h2>Request a <em>Free Consultation</em></h2>
            <p>Share your requirements and our team will get in touch with you shortly.</p>
          </div>

          {submitted ? (
            <div className="eb-contact-success" role="status">
              <CheckCircle2 size={48} />
              <h3>Thank You for Contacting eBizz Software</h3>
              <p>Our team has received your enquiry and will connect with you shortly.</p>
              <button type="button" onClick={() => setSubmitted(false)}>Send another enquiry</button>
              <small>Demo confirmation shown locally. Connect this form to your backend or email service to receive enquiries.</small>
            </div>
          ) : (
            <form className="eb-contact-form" onSubmit={handleSubmit}>
              <div className="eb-contact-field">
                <label htmlFor="contact-full-name">Full Name <b>*</b></label>
                <input id="contact-full-name" name="fullName" value={form.fullName} onChange={updateField} placeholder="Enter your full name" autoComplete="name" required />
              </div>
              <div className="eb-contact-field">
                <label htmlFor="contact-mobile">Mobile Number <b>*</b></label>
                <input id="contact-mobile" name="mobile" type="tel" value={form.mobile} onChange={updateField} placeholder="Enter your mobile number" autoComplete="tel" pattern="[0-9+() -]{7,18}" required />
              </div>
              <div className="eb-contact-field">
                <label htmlFor="contact-email">Email Address <b>*</b></label>
                <input id="contact-email" name="email" type="email" value={form.email} onChange={updateField} placeholder="Enter your email address" autoComplete="email" required />
              </div>
              <div className="eb-contact-field">
                <label htmlFor="contact-company">Company Name <b>*</b></label>
                <input id="contact-company" name="company" value={form.company} onChange={updateField} placeholder="Enter your company name" autoComplete="organization" required />
              </div>
              <div className="eb-contact-field">
                <label htmlFor="contact-business">Business Type <b>*</b></label>
                <span className="eb-contact-select-wrap">
                  <select id="contact-business" name="businessType" value={form.businessType} onChange={updateField} required>
                    <option value="">Select business type</option>
                    {businessTypes.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                  <ChevronDown size={17} />
                </span>
              </div>
              <div className="eb-contact-field">
                <label htmlFor="contact-software">Interested Software <b>*</b></label>
                <span className="eb-contact-select-wrap">
                  <select id="contact-software" name="software" value={form.software} onChange={updateField} required>
                    <option value="">Select software</option>
                    {softwareOptions.map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                  <ChevronDown size={17} />
                </span>
              </div>
              <div className="eb-contact-field">
                <label htmlFor="contact-users">Number of Users</label>
                <span className="eb-contact-input-icon"><Users size={18} /><input id="contact-users" name="users" type="number" min="1" value={form.users} onChange={updateField} placeholder="Enter number of users" /></span>
              </div>
              <div className="eb-contact-field">
                <label htmlFor="contact-go-live">Expected Software Go-Live Date</label>
                <span className="eb-contact-input-icon"><CalendarDays size={18} /><input id="contact-go-live" name="goLiveDate" type="date" value={form.goLiveDate} onChange={updateField} /></span>
              </div>
              <div className="eb-contact-field eb-contact-field-wide">
                <label htmlFor="contact-requirements">Your Requirements <b>*</b></label>
                <textarea id="contact-requirements" name="requirements" value={form.requirements} onChange={updateField} placeholder="Tell us about your business needs, current challenges, and what you are looking for..." rows="3" required />
              </div>
              <div className="eb-contact-submit-row">
                <button type="submit" className="eb-contact-submit">Send Enquiry <ArrowRight size={18} /></button>
                <span>Fields marked <b>*</b> are required.</span>
              </div>
            </form>
          )}
        </section>
      </section>

      <section className="eb-contact-office eb-contact-container">
        <div className="eb-contact-office-copy">
          <span className="eb-contact-section-mark" />
          <h2>Bengaluru Office</h2>
          <p>
            C/o, PRI Works, 883, 2nd Floor, Chinmayee Arcade, 10th A East Cross
            Road, Nataraj Layout, RBI Layout, JP Nagar 7th Phase, Bengaluru,
            Karnataka 560078.
          </p>
        </div>
        <div className="eb-contact-map-visual" aria-label="Decorative map illustration of Bengaluru office area">
          <div className="eb-contact-map-grid" />
          <span className="eb-contact-map-road road-one" />
          <span className="eb-contact-map-road road-two" />
          <span className="eb-contact-map-road road-three" />
          <span className="eb-contact-map-park" />
          <span className="eb-contact-map-pin"><MapPin size={24} fill="currentColor" /></span>
          <span className="eb-contact-map-label">Bengaluru Office</span>
        </div>
      </section>

      <section className="eb-contact-cta eb-contact-container">
        <div className="eb-contact-cta-icon"><Building2 size={43} /></div>
        <div className="eb-contact-cta-copy">
          <h2>Ready to See <em>eBizz in Action?</em></h2>
          <p>Book a free demo and explore the right software for your business.</p>
        </div>
        <a href="#contact-full-name" className="eb-contact-cta-button">Request a Free Consultation <ArrowRight size={18} /></a>
        <div className="eb-contact-cta-orbit" />
      </section>
    </main>
  );
}

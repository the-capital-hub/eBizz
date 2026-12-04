import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ChevronRight, ChevronDown, CheckCircle2,
  Users, Target, Contact, CalendarCheck, FileText, ChartNoAxesCombined,
  MessageSquare, UserRoundCog, ClipboardList, Handshake,
  PhoneCall, Mail, BriefcaseBusiness, TrendingUp, BellRing
} from "lucide-react";
import "./CRMSoftware.css";

const highlights = [
  { icon: <Users />, title: "Lead Management", text: "Capture and track leads" },
  { icon: <Target />, title: "Sales Pipeline", text: "Manage sales opportunities" },
  { icon: <Contact />, title: "Customer Database", text: "Organise customer information" },
  { icon: <CalendarCheck />, title: "Follow-up Management", text: "Keep track of follow-ups" },
];

const features = [
  { icon: <Users />, title: "Lead Generation & Tracking", text: "Capture, organise and track leads through your sales process." },
  { icon: <Target />, title: "Sales Pipeline Management", text: "Manage sales opportunities through a structured pipeline." },
  { icon: <Contact />, title: "Customer Database", text: "Maintain an organised database of customer information." },
  { icon: <UserRoundCog />, title: "Contact Management", text: "Manage customer contact details and relationships." },
  { icon: <BellRing />, title: "Follow-up Reminders", text: "Keep track of important customer follow-ups." },
  { icon: <FileText />, title: "Quotation Management", text: "Prepare and manage customer quotations." },
  { icon: <ClipboardList />, title: "Sales Activity Tracking", text: "Track sales activities and customer interactions." },
  { icon: <MessageSquare />, title: "Customer Communication Records", text: "Maintain records of customer communication." },
  { icon: <Handshake />, title: "Sales Team Management", text: "Organise sales team activities and responsibilities." },
  { icon: <ChartNoAxesCombined />, title: "Performance Reports", text: "Review sales performance through reports." },
];

const benefits = [
  { icon: <BellRing />, title: "Never Miss Important Follow-ups", text: "Keep important customer follow-ups organised." },
  { icon: <Contact />, title: "Organise Customer Information", text: "Keep customer and contact information in one place." },
  { icon: <TrendingUp />, title: "Improve Sales Team Productivity", text: "Support organised sales activities and team coordination." },
  { icon: <Target />, title: "Track Opportunities", text: "Monitor leads and sales opportunities through the pipeline." },
  { icon: <Handshake />, title: "Build Stronger Customer Relationships", text: "Maintain customer communication and relationship records." },
];

const workflow = [
  { icon: <Users />, title: "Capture Leads", text: "Generate and organise new leads." },
  { icon: <Target />, title: "Track Opportunities", text: "Manage opportunities in the sales pipeline." },
  { icon: <MessageSquare />, title: "Follow Up", text: "Record communication and reminders." },
  { icon: <FileText />, title: "Manage Quotations", text: "Prepare and manage customer quotations." },
  { icon: <ChartNoAxesCombined />, title: "Review Performance", text: "Use reports to review sales activity." },
];

const faqs = [
  {
    question: "How does eBizz CRM help my business grow?",
    answer: "eBizz CRM helps manage leads, customers, sales activities, quotations and follow-ups through an organised customer relationship management process.",
  },
  {
    question: "Can I manage leads and customer information?",
    answer: "Yes. Lead generation and tracking, customer database and contact management are included in the listed CRM features.",
  },
  {
    question: "Does eBizz CRM support sales pipeline management?",
    answer: "Yes. Sales pipeline management is one of the core features of eBizz CRM Software.",
  },
  {
    question: "Can I set reminders for customer follow-ups?",
    answer: "Follow-up reminders are included in the CRM feature list to help teams keep track of important follow-ups.",
  },
  {
    question: "Can I manage quotations through CRM?",
    answer: "Yes. Quotation management is included among the CRM features.",
  },
  {
    question: "Can I review sales team performance?",
    answer: "Yes. Sales activity tracking, sales team management and performance reports are included in the listed features.",
  },
];

export default function CRMSoftware() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="crm-page">
      <section className="crm-hero">
        <div className="crm-hero-overlay" />
        <div className="crm-container crm-hero-inner">
          <nav className="crm-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><ChevronRight size={13} />
            <Link to="/products">Products</Link><ChevronRight size={13} />
            <span>CRM Software</span>
          </nav>
          <div className="crm-hero-copy">
            <div className="crm-eyebrow"><span /> CRM SOFTWARE <span /></div>
            <h1>Build Better Customer <strong>Relationships with Smart CRM</strong></h1>
            <p>Manage your leads, customers, sales activities, quotations, and follow-ups with eBizz CRM Software.</p>
            <div className="crm-hero-actions">
              <Link to="/contact" className="crm-button crm-button-gold">Explore CRM Software <ArrowRight size={17} /></Link>
              <a href="#crm-features" className="crm-button crm-button-outline">Explore Features</a>
            </div>
          </div>
        </div>
        <div className="crm-gold-wave" />
      </section>

      <section className="crm-highlights">
        <div className="crm-container crm-highlights-grid">
          {highlights.map((item) => (
            <div className="crm-highlight" key={item.title}>
              <div className="crm-highlight-icon">{item.icon}</div>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="crm-overview crm-section">
        <div className="crm-container crm-overview-grid">
          <div className="crm-overview-visual">
            <img
              src="/images/products/crm-team-dashboard.webp"
              alt="Business team using customer relationship management software"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement.classList.add("crm-overview-fallback");
              }}
            />
            <div className="crm-visual-caption">
              <span className="crm-caption-icon"><BriefcaseBusiness size={22} /></span>
              <span><strong>eBizz CRM Software</strong><small>Leads, customers and sales activities</small></span>
            </div>
          </div>
          <div className="crm-overview-copy">
            <div className="crm-section-label">OVERVIEW</div>
            <h2>Build Better Customer <span>Relationships with Smart CRM</span></h2>
            <p>Manage your leads, customers, sales activities, quotations, and follow-ups with eBizz CRM Software.</p>
            <ul className="crm-check-list">
              <li><CheckCircle2 /> Lead generation and tracking</li>
              <li><CheckCircle2 /> Customer database and contact management</li>
              <li><CheckCircle2 /> Sales pipeline and follow-up reminders</li>
              <li><CheckCircle2 /> Sales activities and performance reports</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="crm-features crm-section" id="crm-features">
        <div className="crm-container">
          <div className="crm-section-heading">
            <div className="crm-section-label">KEY FEATURES</div>
            <h2>Complete Tools for <span>Customer Relationship Management</span></h2>
            <p>Manage leads, customers, quotations, follow-ups and sales activities through eBizz CRM.</p>
          </div>
          <div className="crm-feature-grid">
            {features.map((item, index) => (
              <article className="crm-feature-card" key={item.title}>
                <div className="crm-feature-icon">{item.icon}</div>
                <div className="crm-feature-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
                <span className="crm-feature-index">{String(index + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="crm-benefits crm-section">
        <div className="crm-container crm-benefits-layout">
          <div className="crm-benefits-intro">
            <div className="crm-section-label">WHY USE eBizz CRM?</div>
            <h2>Turn Customer Relationships into <span>Business Opportunities</span></h2>
            <p>Bring customer information and sales activities into a more organised workflow.</p>
          </div>
          <div className="crm-benefit-list">
            {benefits.map((item) => (
              <article className="crm-benefit-item" key={item.title}>
                <span className="crm-benefit-icon">{item.icon}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="crm-workflow crm-section">
        <div className="crm-container crm-workflow-layout">
          <div className="crm-workflow-intro">
            <div className="crm-section-label">HOW IT WORKS</div>
            <h2>From Lead to <span>Customer Relationship</span></h2>
            <p>Organise your customer and sales activities through a connected CRM workflow.</p>
          </div>
          <div className="crm-workflow-steps">
            {workflow.map((item, index) => (
              <React.Fragment key={item.title}>
                <div className="crm-workflow-step">
                  <div className="crm-workflow-icon">{item.icon}</div>
                  <h3>{item.title}</h3><p>{item.text}</p>
                </div>
                {index < workflow.length - 1 && <ArrowRight className="crm-workflow-arrow" size={20} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <section className="crm-faq crm-section">
        <div className="crm-container crm-faq-layout">
          <div className="crm-faq-intro">
            <div className="crm-section-label">FREQUENTLY ASKED QUESTIONS</div>
            <h2>Got Questions? <span>We Have Answers.</span></h2>
            <p>Find answers to common questions about eBizz CRM Software.</p>
          </div>
          <div className="crm-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <article className={`crm-faq-item ${isOpen ? "is-open" : ""}`} key={faq.question}>
                  <button type="button" className="crm-faq-question" aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}>
                    <span>{faq.question}</span><ChevronDown size={19} />
                  </button>
                  {isOpen && <div className="crm-faq-answer">{faq.answer}</div>}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="crm-final-cta">
        <div className="crm-container">
          <div className="crm-final-cta-box">
            <div className="crm-final-cta-copy">
              <div className="crm-section-label">LET'S GET STARTED</div>
              <h2>Build Better <span>Customer Relationships</span></h2>
            </div>
            <div className="crm-final-cta-action">
              <p>Explore eBizz CRM Software and organise your leads, customers, sales activities and follow-ups.</p>
              <Link to="/contact" className="crm-button crm-button-gold">Explore CRM Software <ArrowRight size={17} /></Link>
            </div>
            <div className="crm-cta-decoration" aria-hidden="true"><TrendingUp /></div>
          </div>
        </div>
      </section>
    </main>
  );
}

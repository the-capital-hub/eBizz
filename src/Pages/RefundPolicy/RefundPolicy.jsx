import { useState } from "react";
import {
  FileText, Ban, IndianRupee, CalendarDays, ArrowLeftRight,
  Info, Headphones, Mail, Home, ChevronRight, Menu, X,
  ShieldCheck, CircleHelp, Clock3, ClipboardList
} from "lucide-react";
import "./RefundPolicy.css";

const sections = [
  {
    id: "overview", title: "Overview", icon: FileText,
    intro: "This Refund and Cancellation Policy explains the general process for requesting a cancellation or refund for products and services provided by eBizz Software.",
    paragraphs: [
      "The terms that apply to a particular purchase or service may depend on the product selected, the scope of work, the applicable quotation and any separate agreement accepted by you.",
      "Please review the relevant proposal, order form or service agreement before making a purchase or requesting a cancellation."
    ]
  },
  {
    id: "cancellation", title: "Cancellation Policy", icon: Ban,
    intro: "If you wish to cancel an order, subscription or service, please contact the eBizz Software team using the contact details provided on this page.",
    bullets: [
      ["Before activation", "A cancellation request received before service activation may be reviewed in accordance with the applicable quotation or agreement."],
      ["After activation", "Once a product, subscription or service has been activated or work has commenced, cancellation may be subject to the agreed commercial terms."],
      ["Written confirmation", "Please request written confirmation of any accepted cancellation and any applicable next steps."]
    ],
    note: "The applicable cancellation window and any charges must be confirmed in the relevant order or service agreement."
  },
  {
    id: "refund", title: "Refund Policy", icon: IndianRupee,
    intro: "A refund, where applicable, will be assessed against the product or service purchased and the commercial terms agreed at the time of purchase.",
    bullets: [
      ["Eligibility", "Eligibility for a refund depends on the applicable quotation, order form, subscription terms or service agreement."],
      ["Unused services", "Any treatment of unused, partially delivered or unactivated services will be determined by the relevant agreement."],
      ["Approved refunds", "If a refund is approved, the team will communicate the amount and the expected processing steps."]
    ],
    note: "This website page does not promise a fixed refund period, automatic refund entitlement or a particular deduction. Those details must be confirmed in the applicable agreement."
  },
  {
    id: "subscription", title: "Subscription and Renewals", icon: CalendarDays,
    intro: "Subscription duration, renewal, billing frequency and related charges are governed by the plan and commercial terms agreed for the selected service.",
    paragraphs: [
      "Please review your subscription documentation for renewal dates, notice requirements, plan changes and any recurring charges.",
      "If you do not wish to continue a subscription, contact the team in advance so that your request can be reviewed under the applicable terms."
    ]
  },
  {
    id: "changes", title: "Service Changes", icon: ArrowLeftRight,
    intro: "Requests to change, upgrade, downgrade or modify a service may affect pricing, delivery timelines, subscription terms or the scope of work.",
    paragraphs: [
      "Please contact the team before making a change. Any revised scope, price or timeline should be confirmed in writing before the change takes effect.",
      "Charges for work already completed, third party services or committed resources may be handled according to the applicable agreement."
    ]
  },
  {
    id: "exceptions", title: "Exceptions", icon: Info,
    intro: "Certain purchases or services may have specific conditions that affect cancellation or refund eligibility.",
    bullets: [
      ["Custom development", "Bespoke development, configuration or implementation work may be governed by milestone and delivery terms."],
      ["Third party costs", "Third party licences, payment processing costs or other external charges may be subject to the provider's own terms."],
      ["Completed services", "Services already delivered or consumed may not be treated in the same way as services that have not started."]
    ],
    note: "Any exception should be assessed against the written terms agreed for the specific purchase."
  },
  {
    id: "request", title: "How to Request", icon: Headphones,
    intro: "To raise a cancellation or refund request, contact the eBizz Software team by email.",
    bullets: [
      ["Step 1", "Email info@ebizzsoftware.in with the subject “Refund or Cancellation Request”."],
      ["Step 2", "Include your name, company name, order or invoice reference, product or service details and a brief explanation of your request."],
      ["Step 3", "The team will review the information and contact you if any additional details are required."],
      ["Step 4", "The outcome and any applicable next steps will be communicated to you."]
    ]
  },
  {
    id: "contact", title: "Contact Us", icon: Mail,
    intro: "For questions about this Refund and Cancellation Policy or to submit a request, please contact eBizz Software.",
    contact: true
  }
];

export default function RefundPolicy() {
  const [activeId, setActiveId] = useState("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [expanded, setExpanded] = useState("overview");

  const chooseSection = (id) => {
    setActiveId(id);
    setExpanded(id);
    setMobileNavOpen(false);
    document.getElementById(`refund-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="ebr-page">
      <section className="ebr-hero">
        <div className="ebr-hero-copy">
          <span className="ebr-eyebrow"><span /> TRANSPARENT. CLEAR. CUSTOMER FOCUSED.</span>
          <h1>Refund &amp; <em>Cancellation Policy</em></h1>
          <div className="ebr-gold-line" />
          <p>Understand the guidelines for cancellations, refunds and service changes.</p>
        </div>
        <div className="ebr-hero-art" role="img" aria-label="Shield and rupee symbol representing secure refund handling">
          <div className="ebr-hero-orbit" />
          <div className="ebr-refund-shield"><ShieldCheck /><span>₹</span></div>
          <div className="ebr-hero-checklist"><i /><i /><i /></div>
          <div className="ebr-hero-laptop" />
        </div>
        <div className="ebr-hero-edge" />
      </section>

      <div className="ebr-breadcrumb">
        <a href="/"><Home size={15} /> Home</a><ChevronRight size={15} /><span>Refund &amp; Cancellation Policy</span>
      </div>

      <section className="ebr-layout">
        <aside className={`ebr-sidebar ${mobileNavOpen ? "is-open" : ""}`}>
          <div className="ebr-sidebar-title">
            <h2>Policy Sections</h2>
            <button type="button" aria-label="Close menu" onClick={() => setMobileNavOpen(false)}><X /></button>
          </div>
          <nav aria-label="Refund policy sections">
            {sections.map(({ id, title, icon: Icon }) => (
              <button key={id} type="button" className={`ebr-nav-item ${activeId === id ? "active" : ""}`} onClick={() => chooseSection(id)} aria-current={activeId === id ? "location" : undefined}>
                <Icon /><span>{title}</span><ChevronRight className="ebr-nav-arrow" />
              </button>
            ))}
          </nav>
          <div className="ebr-sidebar-help">
            <CircleHelp /><p>Need help with a refund or cancellation?</p><a href="mailto:info@ebizzsoftware.in">Contact support</a>
          </div>
        </aside>

        <div className="ebr-content">
          <div className="ebr-topline">
            <button className="ebr-mobile-menu" type="button" onClick={() => setMobileNavOpen(true)}><Menu /> Policy Sections</button>
            <span className="ebr-updated"><CalendarDays /> Last updated: <strong>[Insert approved date]</strong></span>
          </div>

          <section className="ebr-overview" id="refund-overview">
            <div className="ebr-overview-heading">
              <span className="ebr-overview-icon"><FileText /></span>
              <div><small>EBIZZ SOFTWARE · CUSTOMER POLICY</small><h2>Overview</h2></div>
            </div>
            <p className="ebr-lead">{sections[0].intro}</p>
            {sections[0].paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="ebr-notice"><Info /><span>Refund and cancellation conditions must be confirmed against the quotation, invoice, subscription terms or service agreement for your purchase.</span></div>
          </section>

          <div className="ebr-sections">
            {sections.slice(1).map((section, index) => {
              const Icon = section.icon;
              const isExpanded = expanded === section.id;
              return (
                <section className={`ebr-section-card ${activeId === section.id ? "selected" : ""}`} id={`refund-${section.id}`} key={section.id}>
                  <button className="ebr-section-trigger" type="button" onClick={() => { setActiveId(section.id); setExpanded(isExpanded ? "" : section.id); }}>
                    <span className="ebr-section-icon"><Icon /></span>
                    <span className="ebr-section-title"><small>0{index + 2} · REFUND POLICY</small><strong>{section.title}</strong></span>
                    <ChevronRight className={`ebr-chevron ${isExpanded ? "open" : ""}`} />
                  </button>
                  {isExpanded && (
                    <div className="ebr-section-body">
                      <p className="ebr-lead">{section.intro}</p>
                      {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      {section.bullets && <ul className="ebr-bullets">{section.bullets.map(([label, text]) => <li key={label}><strong>{label}</strong><span>{text}</span></li>)}</ul>}
                      {section.note && <div className="ebr-note">{section.note}</div>}
                      {section.contact && <div className="ebr-contact-card"><span><Mail /></span><div><strong>eBizz Software</strong><a href="mailto:info@ebizzsoftware.in">info@ebizzsoftware.in</a><small>Please include your invoice or order reference when submitting a request.</small></div></div>}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ebr-support-cta">
        <div className="ebr-support-visual"><Headphones /></div>
        <div className="ebr-support-copy"><small>WE ARE HERE TO HELP</small><h2>Need Assistance?</h2><p>Our team can help with questions about refunds, cancellations and service changes.</p></div>
        <a href="mailto:info@ebizzsoftware.in?subject=Refund%20or%20Cancellation%20Enquiry"><Mail /> Contact Support <ChevronRight /></a>
      </section>
    </main>
  );
}

import { useMemo, useState } from "react";
import {
  FileText, UserRound, Package, CreditCard, ShieldCheck, Ban, Link2,
  AlertTriangle, RefreshCw, Mail, Home, CalendarDays, ChevronRight,
  Menu, X, CircleHelp, Scale, ClipboardCheck
} from "lucide-react";
import "./TermsConditions.css";

const termsSections = [
  {
    id: "agreement",
    title: "Agreement to Terms",
    icon: FileText,
    intro: "These Terms and Conditions govern your access to and use of the eBizz Software website, products and services. By accessing or using our website, you acknowledge that you have read and understood these Terms.",
    paragraphs: [
      "If you do not agree with these Terms, please do not use the website or the relevant services.",
      "Additional terms may apply to particular products, subscriptions, demonstrations or services. Where those terms apply, they should be read together with this document."
    ]
  },
  {
    id: "website",
    title: "Use of Our Website",
    icon: UserRound,
    intro: "You may use this website for lawful purposes and in accordance with these Terms.",
    bullets: [
      ["Accurate information", "Please provide information that is accurate and current when submitting forms or contacting our team."],
      ["Account security", "You are responsible for keeping any account credentials issued to you confidential and for activity carried out through your account, subject to applicable law."],
      ["Lawful use", "You must not use the website in a way that violates applicable laws or interferes with its availability, security or operation."]
    ]
  },
  {
    id: "products",
    title: "Our Products and Services",
    icon: Package,
    intro: "eBizz Software provides business management software solutions and related services, which may include ERP, CRM, POS, accounting, inventory, manufacturing and eCommerce solutions.",
    paragraphs: [
      "Product features, availability, specifications and service scope may vary by solution, package, configuration and business requirements.",
      "Information on this website is provided for general product information. A demonstration or discussion with our team can help clarify whether a solution meets your requirements."
    ]
  },
  {
    id: "payments",
    title: "Payments and Billing",
    icon: CreditCard,
    intro: "Applicable fees, pricing, billing cycles and payment conditions will be communicated in the relevant quotation, proposal, order form or service agreement.",
    bullets: [
      ["Pricing", "Prices and package details may vary according to the selected products, modules, users, implementation and service requirements."],
      ["Payment terms", "Payment due dates, accepted methods, taxes and other charges should be specified in the applicable commercial document."],
      ["Changes and renewals", "Any renewal, upgrade, cancellation or change to a subscription will be governed by the applicable order or service terms."]
    ],
    note: "No specific price, refund entitlement, renewal rule or cancellation period is created by this general website policy. Refer to the signed quotation or agreement."
  },
  {
    id: "intellectual",
    title: "Intellectual Property",
    icon: ShieldCheck,
    intro: "Unless otherwise stated, the website and its content, including text, graphics, logos, design elements and software materials, are owned by or licensed to eBizz Software and are protected by applicable intellectual property laws.",
    paragraphs: [
      "You may view and use website content for your personal or internal business evaluation. You must not copy, reproduce, modify, distribute or commercially exploit website materials without prior written permission, except where permitted by law.",
      "All third party names, trademarks and logos remain the property of their respective owners."
    ]
  },
  {
    id: "acceptable",
    title: "Acceptable Use",
    icon: Ban,
    intro: "You agree not to misuse the website, products or services.",
    bullets: [
      ["Unauthorised access", "Do not attempt to access systems, accounts or data without permission."],
      ["Disruption", "Do not introduce malicious code, interfere with system operation or attempt to disrupt website availability."],
      ["Misuse of content", "Do not use the website to publish or transmit unlawful, fraudulent, harmful or infringing material."],
      ["Reverse engineering", "Do not reverse engineer, decompile or attempt to extract source code except to the extent such restriction is prohibited by applicable law."]
    ]
  },
  {
    id: "third-party",
    title: "Third Party Links",
    icon: Link2,
    intro: "Our website may contain links to third party websites or services for convenience or additional information.",
    paragraphs: [
      "We do not control third party websites and are not responsible for their content, availability, privacy practices or terms. Visiting an external website is at your own discretion.",
      "You should review the terms and privacy policies of any third party website or service you choose to use."
    ]
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    icon: AlertTriangle,
    intro: "To the extent permitted by applicable law, eBizz Software will not be liable for indirect, incidental, special or consequential loss arising from or connected with use of this website.",
    paragraphs: [
      "The website and its general information are provided on an as available basis. We do not warrant that the website will always be uninterrupted, error free or free from harmful components.",
      "Nothing in these Terms excludes or limits liability where such exclusion or limitation is not permitted under applicable law. Product or service commitments, warranties and remedies should be set out in the relevant written agreement."
    ]
  },
  {
    id: "changes",
    title: "Changes to Terms",
    icon: RefreshCw,
    intro: "We may revise these Terms from time to time to reflect changes to our website, products, services or applicable requirements.",
    paragraphs: [
      "The revised Terms will be posted on this page with an updated effective date. Your continued use of the website after the revised Terms are posted will be subject to the updated Terms, to the extent permitted by applicable law.",
      "We encourage you to review this page periodically."
    ]
  },
  {
    id: "contact",
    title: "Contact Us",
    icon: Mail,
    intro: "If you have questions about these Terms and Conditions, please contact eBizz Software.",
    contact: true
  }
];

export default function TermsConditions() {
  const [activeId, setActiveId] = useState("agreement");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [expanded, setExpanded] = useState("agreement");
  const activeSection = useMemo(
    () => termsSections.find((section) => section.id === activeId) || termsSections[0],
    [activeId]
  );

  const selectSection = (id) => {
    setActiveId(id);
    setExpanded(id);
    setMobileNavOpen(false);
    document.getElementById(`terms-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="ebt-page">
      <section className="ebt-hero">
        <div className="ebt-hero-content">
          <span className="ebt-eyebrow"><span /> CLEAR TERMS. BETTER UNDERSTANDING.</span>
          <h1>Terms &amp; <em>Conditions</em></h1>
          <div className="ebt-gold-rule" />
          <p>Please read these terms carefully before using our website, products and services.</p>
        </div>
        <div className="ebt-hero-art" role="img" aria-label="Scales of justice and legal books representing terms and conditions">
          <div className="ebt-art-glow" />
          <div className="ebt-scale">
            <div className="ebt-scale-top" />
            <div className="ebt-scale-beam" />
            <div className="ebt-scale-stem" />
            <div className="ebt-scale-pan ebt-pan-left" />
            <div className="ebt-scale-pan ebt-pan-right" />
            <div className="ebt-scale-base" />
          </div>
          <div className="ebt-law-books"><span>TERMS</span><span>CONDITIONS</span><span>USAGE</span></div>
        </div>
        <div className="ebt-hero-edge" />
      </section>

      <div className="ebt-breadcrumb">
        <a href="/"><Home size={15} /> Home</a><ChevronRight size={15} /><span>Terms &amp; Conditions</span>
      </div>

      <section className="ebt-layout">
        <aside className={`ebt-sidebar ${mobileNavOpen ? "is-open" : ""}`}>
          <div className="ebt-sidebar-heading">
            <h2>Contents</h2>
            <button type="button" aria-label="Close contents menu" onClick={() => setMobileNavOpen(false)}><X /></button>
          </div>
          <nav aria-label="Terms and conditions sections">
            {termsSections.map(({ id, title, icon: Icon }) => (
              <button key={id} type="button" className={`ebt-nav-item ${activeId === id ? "active" : ""}`} onClick={() => selectSection(id)} aria-current={activeId === id ? "location" : undefined}>
                <Icon /><span>{title}</span><ChevronRight className="ebt-nav-arrow" />
              </button>
            ))}
          </nav>
          <div className="ebt-sidebar-help">
            <CircleHelp /><p>Have a question about these Terms?</p><a href="mailto:info@ebizzsoftware.in">Contact our team</a>
          </div>
        </aside>

        <div className="ebt-main">
          <div className="ebt-topline">
            <button className="ebt-mobile-menu" type="button" onClick={() => setMobileNavOpen(true)}><Menu /> Contents</button>
            <div className="ebt-updated"><CalendarDays /><span>Last updated: <strong>[Insert approved date]</strong></span></div>
          </div>

          <section className="ebt-intro-card" id="terms-agreement">
            <div className="ebt-card-title">
              <div><span className="ebt-kicker">EBIZZ SOFTWARE · WEBSITE TERMS</span><h2>Agreement to Terms</h2></div>
              <Scale />
            </div>
            <p className="ebt-lead">{termsSections[0].intro}</p>
            {termsSections[0].paragraphs.map((p) => <p key={p}>{p}</p>)}
            <div className="ebt-notice"><ClipboardCheck /><span>Please review any quotation, subscription document or separate service agreement that applies to the specific eBizz product or service you use.</span></div>
          </section>

          <div className="ebt-section-list">
            {termsSections.slice(1).map((section, index) => {
              const Icon = section.icon;
              const isExpanded = expanded === section.id;
              return (
                <section className={`ebt-section-card ${activeId === section.id ? "selected" : ""}`} id={`terms-${section.id}`} key={section.id}>
                  <button className="ebt-section-heading" type="button" onClick={() => { setActiveId(section.id); setExpanded(isExpanded ? "" : section.id); }}>
                    <span className="ebt-section-icon"><Icon /></span>
                    <span className="ebt-section-heading-text"><small>0{index + 2} · TERMS &amp; CONDITIONS</small><strong>{section.title}</strong></span>
                    <ChevronRight className={`ebt-section-arrow ${isExpanded ? "rotated" : ""}`} />
                  </button>
                  {isExpanded && (
                    <div className="ebt-section-body">
                      <p className="ebt-lead">{section.intro}</p>
                      {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                      {section.bullets && <ul className="ebt-bullets">{section.bullets.map(([label, text]) => <li key={label}><strong>{label}</strong><span>{text}</span></li>)}</ul>}
                      {section.note && <div className="ebt-note">{section.note}</div>}
                      {section.contact && <div className="ebt-contact-card"><span className="ebt-contact-icon"><Mail /></span><div><strong>eBizz Software</strong><a href="mailto:info@ebizzsoftware.in">info@ebizzsoftware.in</a><small>For questions about these Terms, please include the relevant product or service in your message.</small></div></div>}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
          <div className="ebt-footer-note"><ShieldCheck /><p>These website Terms are a general draft and do not replace product specific contracts, quotations or service agreements.</p></div>
        </div>
      </section>
    </main>
  );
}

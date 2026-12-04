import { useMemo, useState } from "react";
import {
  ShieldCheck, Database, Settings, Share2, LockKeyhole, UserRound,
  Cookie, RefreshCw, Mail, Home, CalendarDays, ChevronRight,
  FileText, Menu, X, Eye, CircleHelp
} from "lucide-react";
import "./PrivacyPolicy.css";

const policySections = [
  {
    id: "overview",
    title: "Overview",
    icon: ShieldCheck,
    intro: "This Privacy Policy describes how eBizz Software may collect, use, store and disclose information when you visit our website, enquire about our products, or use our services.",
    paragraphs: [
      "In this policy, “eBizz Software”, “we”, “our” and “us” refer to the organisation operating this website and providing the relevant software solutions.",
      "This page is intended to explain our approach to privacy in clear language. The exact information handled may depend on the product, service, communication channel and your relationship with us."
    ]
  },
  {
    id: "information",
    title: "Information We Collect",
    icon: Database,
    intro: "The information we collect depends on how you interact with eBizz Software.",
    bullets: [
      ["Contact information", "Such as your name, email address, phone number and other details you choose to share when you contact us or request a demonstration."],
      ["Business information", "Such as company name, business type, role and requirements that you provide in an enquiry."],
      ["Technical information", "Such as browser type, device information, approximate usage data and website interaction details, where collected through applicable technologies."],
      ["Communication details", "Information contained in messages, support requests or other communications you send to us."]
    ]
  },
  {
    id: "use",
    title: "How We Use Information",
    icon: Settings,
    intro: "Information may be used for purposes connected with operating our website and responding to your requests.",
    bullets: [
      ["Respond to enquiries", "To contact you about product questions, demo requests or service enquiries."],
      ["Provide services", "To deliver, maintain and support the products or services you request."],
      ["Improve our offerings", "To understand website usage, improve functionality and develop our products and services."],
      ["Communicate with you", "To send service related information and, where permitted, relevant updates about our offerings."],
      ["Protect our systems", "To help detect misuse, maintain security and address technical issues."]
    ]
  },
  {
    id: "sharing",
    title: "Data Sharing",
    icon: Share2,
    intro: "We do not sell your personal information. Information may be shared only where appropriate for the purposes described in this policy.",
    bullets: [
      ["Service providers", "With trusted providers who help operate our website, communications, hosting or business services, subject to appropriate arrangements."],
      ["Legal requirements", "Where disclosure is required by applicable law, regulation, legal process or a valid request from an authorised authority."],
      ["Business changes", "Where relevant to a merger, restructuring or transfer of business, subject to applicable privacy requirements."]
    ],
    note: "The actual providers and data flows should be documented and confirmed by eBizz Software before this policy is published."
  },
  {
    id: "security",
    title: "Data Security",
    icon: LockKeyhole,
    intro: "We take reasonable measures intended to protect information against unauthorised access, loss, misuse, alteration or disclosure.",
    paragraphs: [
      "Security measures may include access controls, operational safeguards and technical protections appropriate to the systems and information involved.",
      "No website, network or electronic storage method can be guaranteed to be completely secure. Please use care when sending information online and contact us if you believe your information has been used improperly."
    ]
  },
  {
    id: "rights",
    title: "Your Rights",
    icon: UserRound,
    intro: "Depending on applicable law and the circumstances, you may have rights in relation to your personal information.",
    bullets: [
      ["Access", "Ask whether we hold personal information about you and request access where applicable."],
      ["Correction", "Ask us to correct information that is inaccurate or incomplete."],
      ["Deletion", "Request deletion of personal information where applicable legal requirements allow."],
      ["Withdraw consent", "Where processing is based on consent, you may request to withdraw that consent."],
      ["Raise a concern", "Contact us with a privacy question or concern."]
    ],
    note: "Requests may need identity verification. Some information may be retained where required or permitted by law."
  },
  {
    id: "cookies",
    title: "Cookies",
    icon: Cookie,
    intro: "Our website may use cookies or similar technologies to support website functionality and understand how visitors use the site.",
    paragraphs: [
      "Cookies are small files stored by your browser. Depending on the technologies enabled on the website, they may help remember preferences, support essential features or provide usage insights.",
      "You can manage cookies through your browser settings. Disabling certain cookies may affect how parts of the website function."
    ],
    note: "Before publishing, confirm which cookies, analytics tools, advertising pixels and consent controls are actually used on the live website."
  },
  {
    id: "updates",
    title: "Updates to This Policy",
    icon: RefreshCw,
    intro: "We may revise this Privacy Policy when our practices, services or applicable requirements change.",
    paragraphs: [
      "The updated version will be published on this page. The date shown at the top of the policy should be changed whenever a new version is approved and published.",
      "We encourage you to review this page periodically so that you remain informed about how information is handled."
    ]
  },
  {
    id: "contact",
    title: "Contact Us",
    icon: Mail,
    intro: "If you have a question, request or concern about this Privacy Policy or the way information is handled, please contact eBizz Software.",
    contact: true
  }
];

export default function PrivacyPolicy() {
  const [activeId, setActiveId] = useState("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const activeSection = useMemo(
    () => policySections.find((section) => section.id === activeId) || policySections[0],
    [activeId]
  );

  const selectSection = (id) => {
    setActiveId(id);
    setMobileNavOpen(false);
    document.getElementById(`privacy-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="ebp-page">
      <section className="ebp-hero">
        <div className="ebp-hero-content">
          <span className="ebp-eyebrow"><span /> YOUR PRIVACY MATTERS</span>
          <h1>Privacy <em>Policy</em></h1>
          <div className="ebp-gold-rule" />
          <p>We value your privacy and are committed to handling your information with care and transparency.</p>
        </div>
        <div className="ebp-hero-art" role="img" aria-label="Illustration representing data privacy and protection">
          <div className="ebp-shield-orbit"><ShieldCheck /></div>
          <div className="ebp-art-node ebp-node-user"><UserRound /></div>
          <div className="ebp-art-node ebp-node-file"><FileText /></div>
          <div className="ebp-art-node ebp-node-cloud"><LockKeyhole /></div>
          <div className="ebp-art-glow" />
        </div>
        <div className="ebp-hero-edge" />
      </section>

      <div className="ebp-breadcrumb">
        <a href="/"><Home size={15} /> Home</a>
        <ChevronRight size={15} />
        <span>Privacy Policy</span>
      </div>

      <section className="ebp-policy-layout">
        <aside className={`ebp-sidebar ${mobileNavOpen ? "is-open" : ""}`}>
          <div className="ebp-sidebar-heading">
            <h2>Policy Sections</h2>
            <button className="ebp-sidebar-close" type="button" aria-label="Close policy menu" onClick={() => setMobileNavOpen(false)}><X /></button>
          </div>
          <nav aria-label="Privacy policy sections">
            {policySections.map(({ id, title, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className={`ebp-nav-item ${activeId === id ? "active" : ""}`}
                onClick={() => selectSection(id)}
                aria-current={activeId === id ? "location" : undefined}
              >
                <Icon /><span>{title}</span><ChevronRight className="ebp-nav-chevron" />
              </button>
            ))}
          </nav>
          <div className="ebp-sidebar-help">
            <CircleHelp />
            <p>Need help with a privacy question?</p>
            <a href="mailto:info@ebizzsoftware.in">Contact our team</a>
          </div>
        </aside>

        <div className="ebp-policy-main">
          <div className="ebp-policy-topline">
            <button className="ebp-mobile-menu" type="button" onClick={() => setMobileNavOpen(true)}><Menu /> Policy Sections</button>
            <div className="ebp-updated"><CalendarDays /> <span>Last updated: <strong>[Insert approved date]</strong></span></div>
          </div>

          <section className="ebp-overview-panel" id="privacy-overview">
            <div className="ebp-content-title">
              <div>
                <span className="ebp-section-label">EBIZZ SOFTWARE · PRIVACY</span>
                <h2>Overview</h2>
              </div>
              <ShieldCheck />
            </div>
            <p className="ebp-lead">{policySections[0].intro}</p>
            {policySections[0].paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="ebp-notice"><LockKeyhole /><span>This page is a general privacy policy draft. Please review it against the actual data practices of the live website and software before publication.</span></div>
          </section>

          <div className="ebp-detail-list">
            {policySections.slice(1).map((section, index) => {
              const Icon = section.icon;
              return (
                <section className={`ebp-detail-card ${activeId === section.id ? "selected" : ""}`} id={`privacy-${section.id}`} key={section.id}>
                  <button className="ebp-detail-heading" type="button" onClick={() => setActiveId(section.id)}>
                    <span className="ebp-detail-icon"><Icon /></span>
                    <span className="ebp-detail-heading-text"><small>0{index + 2} · PRIVACY POLICY</small><strong>{section.title}</strong></span>
                    <ChevronRight className="ebp-detail-arrow" />
                  </button>
                  <div className="ebp-detail-body">
                    <p className="ebp-lead">{section.intro}</p>
                    {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {section.bullets && (
                      <ul className="ebp-policy-bullets">
                        {section.bullets.map(([label, text]) => <li key={label}><strong>{label}</strong><span>{text}</span></li>)}
                      </ul>
                    )}
                    {section.note && <div className="ebp-note">{section.note}</div>}
                    {section.contact && (
                      <div className="ebp-contact-card">
                        <div className="ebp-contact-icon"><Mail /></div>
                        <div><strong>eBizz Software</strong><a href="mailto:info@ebizzsoftware.in">info@ebizzsoftware.in</a><span>For privacy related enquiries, please include enough detail for our team to understand your request.</span></div>
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
          <div className="ebp-policy-footer-note"><Eye /><p>We aim to explain our privacy practices clearly. Please contact us if you need clarification about this policy.</p></div>
        </div>
      </section>
    </main>
  );
}

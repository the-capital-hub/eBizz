import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ChevronRight, ChevronDown, CheckCircle2, ClipboardList,
  Layers3, Boxes, Factory, Package, PackageCheck, ShoppingCart, Warehouse,
  FileText, ChartNoAxesCombined, Settings, Eye, Users, Cog, ShieldCheck,
  ReceiptText
} from "lucide-react";
import "./ManufacturingERP.css";

const highlights = [
  { icon: <Cog />, title: "Production Planning", text: "Plan and manage production" },
  { icon: <Layers3 />, title: "Material Management", text: "Monitor raw material consumption" },
  { icon: <ChartNoAxesCombined />, title: "Inventory Management", text: "Track inventory and finished goods" },
  { icon: <ShieldCheck />, title: "Integrated Operations", text: "Connect important business activities" },
];

const features = [
  { icon: <Layers3 />, title: "Bill of Materials (BOM)", text: "Manage materials and components required for manufacturing." },
  { icon: <ClipboardList />, title: "Manufacturing Work Orders", text: "Create and manage manufacturing work orders." },
  { icon: <Boxes />, title: "Raw Material Consumption", text: "Monitor raw material consumption during production." },
  { icon: <Cog />, title: "Production Planning", text: "Plan production activities and requirements." },
  { icon: <PackageCheck />, title: "Finished Goods Management", text: "Manage finished goods as part of your operations." },
  { icon: <Package />, title: "Inventory Tracking", text: "Track inventory across materials and finished goods." },
  { icon: <ShoppingCart />, title: "Purchase Management", text: "Manage purchases required for manufacturing." },
  { icon: <ReceiptText />, title: "Sales Order Management", text: "Manage sales orders alongside manufacturing activities." },
  { icon: <Warehouse />, title: "Warehouse Management", text: "Manage warehouse operations and inventory." },
  { icon: <FileText />, title: "GST Accounting", text: "Manage GST accounting through the ERP solution." },
  { icon: <FileText />, title: "e-Invoicing & e-Way Bill", text: "Access e-Invoicing and e-Way Bill functionality." },
  { icon: <ChartNoAxesCombined />, title: "Production Reports", text: "Access reports related to production operations." },
];

const benefits = [
  { icon: <Eye />, title: "Improve Production Visibility", text: "Improve visibility across production activities." },
  { icon: <Boxes />, title: "Monitor Raw Material Consumption", text: "Keep track of raw material consumption." },
  { icon: <ClipboardList />, title: "Reduce Manual Recordkeeping", text: "Reduce dependence on manual records." },
  { icon: <Package />, title: "Connect Production & Inventory", text: "Manage production and inventory together." },
  { icon: <Settings />, title: "Track Manufacturing Operations", text: "Track manufacturing activities through an integrated system." },
  { icon: <Users />, title: "Improve Department Coordination", text: "Improve coordination between departments." },
];

const workflow = [
  { icon: <ClipboardList />, title: "Plan Production", text: "Plan production activities and requirements." },
  { icon: <Layers3 />, title: "Manage Materials", text: "Organise materials through the Bill of Materials." },
  { icon: <Factory />, title: "Manage Work Orders", text: "Manage manufacturing work orders and consumption." },
  { icon: <PackageCheck />, title: "Manage Finished Goods", text: "Manage finished goods and inventory." },
];

const faqs = [
  { q: "Does Manufacturing ERP support Bill of Materials (BOM)?", a: "Yes. Bill of Materials (BOM) is included among the Manufacturing ERP features." },
  { q: "Can I manage manufacturing work orders?", a: "Yes. The solution includes manufacturing work order management and production planning." },
  { q: "Can I track raw material consumption?", a: "Yes. Raw material consumption and inventory tracking are included in the listed features." },
  { q: "Does the solution include warehouse management?", a: "Yes. Warehouse management is included alongside inventory, purchase and sales order management." },
  { q: "Does Manufacturing ERP support GST and e-Invoicing?", a: "The listed features include GST accounting, e-Invoicing and e-Way Bill functionality." },
  { q: "Can I view production reports?", a: "Yes. Production reports are included in the Manufacturing ERP feature list." },
];

export default function ManufacturingERP() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="mfg-page">
      <section className="mfg-hero">
        <div className="mfg-hero-shade" />
        <div className="mfg-container mfg-hero-inner">
          <nav className="mfg-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><ChevronRight size={13} />
            <Link to="/products">Products</Link><ChevronRight size={13} />
            <span>Manufacturing ERP</span>
          </nav>
          <div className="mfg-hero-copy">
            <div className="mfg-eyebrow"><span /> MANUFACTURING ERP <span /></div>
            <h1>Smart Manufacturing<strong>ERP Solution</strong></h1>
            <p>Manage production processes, raw materials, inventory, purchases, and finished goods through an integrated manufacturing ERP solution.</p>
            <div className="mfg-hero-buttons">
              <Link to="/contact" className="mfg-button mfg-button-gold">Book a Demo <ArrowRight size={17} /></Link>
              <a href="#mfg-features" className="mfg-button mfg-button-outline">Explore Features</a>
            </div>
          </div>
        </div>
        <div className="mfg-gold-wave" />
      </section>

      <section className="mfg-highlights">
        <div className="mfg-container mfg-highlights-grid">
          {highlights.map((item) => <div className="mfg-highlight" key={item.title}>
            <div className="mfg-highlight-icon">{item.icon}</div>
            <div><h3>{item.title}</h3><p>{item.text}</p></div>
          </div>)}
        </div>
      </section>

      <section className="mfg-overview mfg-section">
        <div className="mfg-container mfg-overview-grid">
          <div className="mfg-dashboard-visual">
            <img src="/images/products/manufacturing-erp-dashboard.webp"
              alt="Manufacturing ERP dashboard displayed on a laptop"
              onError={(e) => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement.classList.add("mfg-dashboard-fallback"); }} />
            <div className="mfg-dashboard-caption">
              <span className="mfg-caption-icon"><Factory size={22} /></span>
              <span><strong>Manufacturing ERP</strong><small>Integrated business management</small></span>
            </div>
          </div>
          <div className="mfg-overview-copy">
            <div className="mfg-section-label">OVERVIEW</div>
            <h2>Streamline Your <span>Manufacturing Operations</span></h2>
            <p>Manage production processes, raw materials, inventory, purchases, and finished goods through an integrated manufacturing ERP solution.</p>
            <ul className="mfg-check-list">
              <li><CheckCircle2 /> Manage production processes</li>
              <li><CheckCircle2 /> Monitor raw material consumption</li>
              <li><CheckCircle2 /> Manage production and inventory together</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mfg-features mfg-section" id="mfg-features">
        <div className="mfg-container">
          <div className="mfg-section-heading">
            <div className="mfg-section-label">KEY FEATURES</div>
            <h2>Key Capabilities for Manufacturing <span>Businesses</span></h2>
            <p>Essential tools to manage production, materials, inventory and connected business operations.</p>
          </div>
          <div className="mfg-feature-grid">
            {features.map((item, index) => <article className="mfg-feature-card" key={item.title}>
              <div className="mfg-feature-icon">{item.icon}</div>
              <div className="mfg-feature-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
              <span className="mfg-feature-index">{String(index + 1).padStart(2, "0")}</span>
            </article>)}
          </div>
        </div>
      </section>

      <section className="mfg-workflow mfg-section">
        <div className="mfg-container mfg-workflow-layout">
          <div className="mfg-workflow-intro">
            <div className="mfg-section-label">HOW IT WORKS</div>
            <h2>From Planning to <span>Finished Goods</span></h2>
            <p>Manage connected manufacturing activities through an integrated business management solution.</p>
          </div>
          <div className="mfg-workflow-steps">
            {workflow.map((item, index) => <React.Fragment key={item.title}>
              <div className="mfg-workflow-step">
                <div className="mfg-workflow-icon">{item.icon}</div>
                <h3>{item.title}</h3><p>{item.text}</p>
              </div>
              {index < workflow.length - 1 && <ArrowRight className="mfg-workflow-arrow" size={21} />}
            </React.Fragment>)}
          </div>
        </div>
      </section>

      <section className="mfg-benefits mfg-section">
        <div className="mfg-container">
          <div className="mfg-section-heading">
            <div className="mfg-section-label">BUSINESS BENEFITS</div>
            <h2>Designed to Support Better <span>Manufacturing Management</span></h2>
            <p>Bring important manufacturing activities together and improve visibility and coordination across operations.</p>
          </div>
          <div className="mfg-benefit-grid">
            {benefits.map((item) => <article className="mfg-benefit-card" key={item.title}>
              <span className="mfg-benefit-icon">{item.icon}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="mfg-faq mfg-section">
        <div className="mfg-container mfg-faq-layout">
          <div className="mfg-faq-intro">
            <div className="mfg-section-label">FREQUENTLY ASKED QUESTIONS</div>
            <h2>Got Questions? <span>We Have Answers.</span></h2>
            <p>Find answers to common questions about Manufacturing ERP.</p>
          </div>
          <div className="mfg-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return <article className={`mfg-faq-item ${isOpen ? "is-open" : ""}`} key={faq.q}>
                <button type="button" className="mfg-faq-question" aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}>
                  <span>{faq.q}</span><ChevronDown size={19} />
                </button>
                {isOpen && <div className="mfg-faq-answer">{faq.a}</div>}
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="mfg-final-cta">
        <div className="mfg-container">
          <div className="mfg-final-cta-box">
            <div className="mfg-final-cta-copy">
              <div className="mfg-section-label">LET'S GET STARTED</div>
              <h2>Ready to Digitize Your <span>Manufacturing Business?</span></h2>
            </div>
            <div className="mfg-final-cta-action">
              <p>Request a personalised demo and explore how eBizz can help you manage manufacturing operations.</p>
              <Link to="/contact" className="mfg-button mfg-button-gold">Request a Demo <ArrowRight size={17} /></Link>
            </div>
            <div className="mfg-cta-decoration" aria-hidden="true"><Factory /></div>
          </div>
        </div>
      </section>
    </main>
  );
}

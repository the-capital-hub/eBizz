import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  BriefcaseBusiness,
  FileText,
  ShoppingCart,
  Package,
  ClipboardList,
  Users,
  Wrench,
  MapPinned,
  ChartColumnIncreasing,
  Boxes,
  UserRound,
  ReceiptText,
  CalendarDays,
  Workflow,
  Building2,
  Settings,
} from "lucide-react";
import "./ProjectServicesERP.css";

const highlights = [
  { icon: <BriefcaseBusiness />, title: "Project Management", text: "Manage project related activities" },
  { icon: <FileText />, title: "Quotations", text: "Manage sales and purchase quotations" },
  { icon: <Package />, title: "Inventory Management", text: "Organise inventory and warehouse activities" },
  { icon: <ChartColumnIncreasing />, title: "Project Tracking", text: "Track project and business activities" },
];

const features = [
  { icon: <BriefcaseBusiness />, title: "Project Management", text: "Manage project related activities through one integrated system." },
  { icon: <FileText />, title: "Sales Quotations", text: "Prepare and manage quotations for customers." },
  { icon: <FileText />, title: "Purchase Quotations", text: "Organise purchase quotations for business requirements." },
  { icon: <ShoppingCart />, title: "Purchase Management", text: "Manage purchases connected with project operations." },
  { icon: <Boxes />, title: "Inventory Management", text: "Manage inventory required for projects and services." },
  { icon: <ClipboardList />, title: "Task & Activity Management", text: "Organise project tasks and related activities." },
  { icon: <Users />, title: "Customer Management", text: "Keep customer information organised." },
  { icon: <Wrench />, title: "Service Management", text: "Manage service related business operations." },
  { icon: <MapPinned />, title: "Project Tracking", text: "Track project activities and progress." },
  { icon: <ChartColumnIncreasing />, title: "Business Reports", text: "Access reports to review business operations." },
];

const benefits = [
  { icon: <EyeIcon />, title: "Better Project Visibility", text: "Get a clearer view of project related activities." },
  { icon: <Workflow />, title: "Organised Business Operations", text: "Bring project and operational activities together." },
  { icon: <Users />, title: "Improved Task Coordination", text: "Keep tasks and activities organised." },
  { icon: <Building2 />, title: "Centralised Information", text: "Manage project, customer and operational information in one system." },
  { icon: <Settings />, title: "Better Resource Management", text: "Support resource management across project activities." },
];

function EyeIcon() {
  return <ChartColumnIncreasing />;
}

const workflow = [
  { icon: <BriefcaseBusiness />, title: "Manage Projects", text: "Organise project related activities." },
  { icon: <FileText />, title: "Prepare Quotations", text: "Manage sales and purchase quotations." },
  { icon: <ClipboardList />, title: "Track Activities", text: "Manage tasks and project progress." },
  { icon: <Package />, title: "Manage Operations", text: "Coordinate purchases, inventory and services." },
];

const faqs = [
  {
    question: "Can I manage project related activities with eBizz Project Services ERP?",
    answer: "Yes. Project management, task and activity management, and project tracking are included in the listed features.",
  },
  {
    question: "Does the system support sales and purchase quotations?",
    answer: "Yes. The solution includes both sales quotations and purchase quotations.",
  },
  {
    question: "Can I manage purchases and inventory?",
    answer: "Yes. Purchase management and inventory management are included in the Project Services ERP feature list.",
  },
  {
    question: "Does it include customer and service management?",
    answer: "Yes. Customer management and service management are among the listed features.",
  },
  {
    question: "Can I track project activities?",
    answer: "Yes. Project tracking and task and activity management are included.",
  },
  {
    question: "Are business reports available?",
    answer: "Yes. Business reports are included in the listed Project Services ERP features.",
  },
];

export default function ProjectServicesERP() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="pserp-page">
      {/* HERO */}
      <section className="pserp-hero">
        <div className="pserp-hero-overlay" />
        <div className="pserp-container pserp-hero-inner">
          <nav className="pserp-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><ChevronRight size={13} />
            <Link to="/products">Products</Link><ChevronRight size={13} />
            <span>Project Services ERP</span>
          </nav>

          <div className="pserp-hero-copy">
            <div className="pserp-eyebrow"><span /> PROJECT SERVICES ERP <span /></div>
            <h1>Manage Projects, People &amp;<strong>Business Operations</strong></h1>
            <p>
              eBizz Project Services ERP helps businesses manage project related
              activities, quotations, purchases, inventory, and service
              operations through an integrated business management system.
            </p>
            <div className="pserp-hero-actions">
              <Link to="/contact" className="pserp-button pserp-button-gold">
                Schedule a Demo <ArrowRight size={17} />
              </Link>
              <a href="#pserp-features" className="pserp-button pserp-button-outline">
                Explore Features
              </a>
            </div>
          </div>
        </div>
        <div className="pserp-gold-wave" />
      </section>

      {/* HIGHLIGHTS */}
      <section className="pserp-highlights">
        <div className="pserp-container pserp-highlights-grid">
          {highlights.map((item) => (
            <div className="pserp-highlight" key={item.title}>
              <div className="pserp-highlight-icon">{item.icon}</div>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="pserp-overview pserp-section">
        <div className="pserp-container pserp-overview-grid">
          <div className="pserp-dashboard-visual">
            <img
              src="/images/products/project-services-erp-dashboard.webp"
              alt="Project Services ERP dashboard shown on a laptop"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement.classList.add("pserp-dashboard-fallback");
              }}
            />
            <div className="pserp-dashboard-caption">
              <span className="pserp-caption-icon"><BriefcaseBusiness size={22} /></span>
              <span><strong>eBizz Project Services ERP</strong><small>Project and business management</small></span>
            </div>
          </div>

          <div className="pserp-overview-copy">
            <div className="pserp-section-label">OVERVIEW</div>
            <h2>Manage Your Projects with a Powerful <span>ERP</span></h2>
            <p>
              eBizz Project Services ERP helps businesses manage project-related
              activities, quotations, purchases, inventory, and service
              operations through an integrated business management system.
            </p>
            <ul className="pserp-check-list">
              <li><CheckCircle2 /> Manage project related activities</li>
              <li><CheckCircle2 /> Organise quotations, purchases and inventory</li>
              <li><CheckCircle2 /> Track tasks, activities and services</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="pserp-features pserp-section" id="pserp-features">
        <div className="pserp-container">
          <div className="pserp-section-heading">
            <div className="pserp-section-label">KEY FEATURES</div>
            <h2>Comprehensive Project Management <span>Capabilities</span></h2>
            <p>Manage projects, quotations, purchases, inventory and service operations from one platform.</p>
          </div>
          <div className="pserp-feature-grid">
            {features.map((item, index) => (
              <article className="pserp-feature-card" key={item.title}>
                <div className="pserp-feature-icon">{item.icon}</div>
                <div className="pserp-feature-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
                <span className="pserp-feature-index">{String(index + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="pserp-benefits pserp-section">
        <div className="pserp-container pserp-benefits-layout">
          <div className="pserp-benefits-intro">
            <div className="pserp-section-label">BUSINESS BENEFITS</div>
            <h2>Bring Your Project Operations <span>Together</span></h2>
            <p>Support better visibility, coordination and organisation across project and service activities.</p>
          </div>
          <div className="pserp-benefit-grid">
            {benefits.map((item) => (
              <article className="pserp-benefit-card" key={item.title}>
                <span className="pserp-benefit-icon">{item.icon}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="pserp-workflow pserp-section">
        <div className="pserp-container pserp-workflow-layout">
          <div className="pserp-workflow-intro">
            <div className="pserp-section-label">HOW IT WORKS</div>
            <h2>From Project Setup to <span>Operational Clarity</span></h2>
            <p>Manage project activities through connected quotations, tasks, purchases, inventory and services.</p>
          </div>
          <div className="pserp-workflow-steps">
            {workflow.map((item, index) => (
              <React.Fragment key={item.title}>
                <div className="pserp-workflow-step">
                  <div className="pserp-workflow-icon">{item.icon}</div>
                  <h3>{item.title}</h3><p>{item.text}</p>
                </div>
                {index < workflow.length - 1 && <ArrowRight className="pserp-workflow-arrow" size={21} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT BASED BUSINESSES */}
      <section className="pserp-audience pserp-section">
        <div className="pserp-container pserp-audience-layout">
          <div className="pserp-audience-intro">
            <div className="pserp-section-label">WHO IT SUPPORTS</div>
            <h2>For Project &amp; <span>Service Businesses</span></h2>
            <p>Designed for businesses that manage projects, service activities and day to day operations.</p>
          </div>
          <div className="pserp-audience-panel">
            <div className="pserp-audience-item"><Building2 /><span>Project Based Businesses</span></div>
            <div className="pserp-audience-item"><Wrench /><span>Service Based Businesses</span></div>
            <div className="pserp-audience-item"><ClipboardList /><span>Project Operations Teams</span></div>
            <div className="pserp-audience-item"><Users /><span>Customer Service Teams</span></div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pserp-faq pserp-section">
        <div className="pserp-container pserp-faq-layout">
          <div className="pserp-faq-intro">
            <div className="pserp-section-label">FREQUENTLY ASKED QUESTIONS</div>
            <h2>Got Questions? <span>We Have Answers.</span></h2>
            <p>Find answers to common questions about eBizz Project Services ERP.</p>
          </div>
          <div className="pserp-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <article className={`pserp-faq-item ${isOpen ? "is-open" : ""}`} key={faq.question}>
                  <button type="button" className="pserp-faq-question" aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}>
                    <span>{faq.question}</span><ChevronDown size={19} />
                  </button>
                  {isOpen && <div className="pserp-faq-answer">{faq.answer}</div>}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pserp-final-cta">
        <div className="pserp-container">
          <div className="pserp-final-cta-box">
            <div className="pserp-final-cta-copy">
              <div className="pserp-section-label">LET'S GET STARTED</div>
              <h2>Ready to Simplify Your <span>Project Operations?</span></h2>
            </div>
            <div className="pserp-final-cta-action">
              <p>Schedule a Project ERP demo and explore how eBizz can support your project and service operations.</p>
              <Link to="/contact" className="pserp-button pserp-button-gold">
                Schedule a Project ERP Demo <ArrowRight size={17} />
              </Link>
            </div>
            <div className="pserp-cta-decoration" aria-hidden="true"><Building2 /></div>
          </div>
        </div>
      </section>
    </main>
  );
}

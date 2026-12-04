import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  Calculator,
  ChartNoAxesCombined,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  GitBranch,
  Package,
  PackageCheck,
  ShoppingCart,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";
import "./GeneralTradingERP.css";

const highlights = [
  {
    icon: PackageCheck,
    title: "Inventory Management",
    description: "Track stock and product movement",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Sales & Purchases",
    description: "Manage everyday trading activities",
  },
  {
    icon: GitBranch,
    title: "Multi Branch",
    description: "Centralised business operations",
  },
  {
    icon: Calculator,
    title: "GST & Accounting",
    description: "Manage accounts and tax activities",
  },
];

const featureGroups = [
  {
    number: "01",
    icon: Warehouse,
    title: "Inventory Management",
    description:
      "Manage product information and monitor stock movement across your business.",
    features: [
      "Real-time stock tracking",
      "Stock adjustments",
      "Product and category management",
      "Stock movement reports",
    ],
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "Sales Management",
    description:
      "Organise customer sales activities, quotations, orders and invoicing.",
    features: [
      "Sales quotations",
      "Sales orders",
      "Customer invoicing",
      "Sales returns",
      "Customer account management",
    ],
  },
  {
    number: "03",
    icon: Truck,
    title: "Purchase Management",
    description:
      "Manage supplier information and keep purchase activities organised.",
    features: [
      "Purchase quotations",
      "Purchase orders",
      "Supplier management",
      "Purchase bills",
      "Purchase returns",
    ],
  },
  {
    number: "04",
    icon: Calculator,
    title: "GST & Accounting",
    description:
      "Manage accounting and tax related activities within your trading operations.",
    features: [
      "GST accounting",
      "Tax calculations",
      "e-Invoicing",
      "e-Way Bill",
      "Financial reporting",
    ],
  },
  {
    number: "05",
    icon: Building2,
    title: "Multi Branch Management",
    description:
      "Coordinate business activities across branches and multiple locations.",
    features: [
      "Centralised business operations",
      "Branch-wise stock management",
      "Branch-wise sales reports",
      "Multi-location monitoring",
    ],
  },
];

const benefits = [
  "Manage purchasing and sales from one platform",
  "Maintain visibility of stock movement",
  "Organise customer and supplier information",
  "Manage GST and accounting activities",
  "Monitor branch-wise business operations",
  "Access stock movement and financial reports",
];

const industries = [
  {
    title: "General Trading",
    image: "/images/products/general-trading.webp",
  },
  {
    title: "Wholesale & Distribution",
    image: "/images/products/wholesale-distributors.webp",
  },
  {
    title: "Retail Businesses",
    image: "/images/products/retail.webp",
  },
  {
    title: "Warehousing",
    image: "/images/products/warehousing-inventory.webp",
  },
];

const faqs = [
  {
    question: "What is eBizz General Trading ERP?",
    answer:
      "eBizz General Trading ERP helps trading companies manage purchasing, sales, inventory, accounting and warehouse management through one business management platform.",
  },
  {
    question: "Can I manage sales and purchases in the same system?",
    answer:
      "The solution includes sales quotations, sales orders, customer invoicing, purchase quotations, purchase orders, purchase bills and returns.",
  },
  {
    question: "Does the ERP support GST and e-Invoicing?",
    answer:
      "The listed GST and accounting features include GST accounting, tax calculations, e-Invoicing, e-Way Bill and financial reporting.",
  },
  {
    question: "Can I manage multiple branches?",
    answer:
      "Multi Branch Management includes centralised business operations, branch-wise stock management, branch-wise sales reports and multi-location monitoring.",
  },
  {
    question: "Can I request a product demonstration?",
    answer:
      "Yes. Use the Request a Demo button to contact the eBizz team about a General Trading ERP demonstration.",
  },
];

function TradingHero() {
  return (
    <section className="gterp-hero">
      <div className="gterp-hero-bg" />

      <div className="gterp-container gterp-hero-inner">
        <div className="gterp-hero-content">
          <div className="gterp-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <Link to="/products">Products</Link>
            <span>›</span>
            <span>General Trading ERP</span>
          </div>

          <span className="gterp-eyebrow">
            <i />
            GENERAL TRADING ERP
          </span>

          <h1>
            Manage Your Trading
            <span> Business from One Place</span>
          </h1>

          <p>
            eBizz General Trading ERP helps trading companies manage their
            complete business operations, from purchasing and sales to
            inventory, accounting, and warehouse management.
          </p>

          <div className="gterp-hero-actions">
            <Link to="/contact" className="gterp-btn-primary">
              Request a Demo
              <ArrowRight size={17} />
            </Link>

            <a href="#gterp-features" className="gterp-btn-outline">
              Explore Features
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="gterp-hero-checks">
            <span>
              <CheckCircle2 size={15} />
              Trading Operations
            </span>
            <span>
              <CheckCircle2 size={15} />
              Inventory Management
            </span>
            <span>
              <CheckCircle2 size={15} />
              Financial Management
            </span>
          </div>
        </div>

        <div className="gterp-hero-visual">
          <img
            src="/images/products/general-trading.webp"
            alt="Trading business professional managing warehouse inventory"
          />

          <div className="gterp-hero-image-shade" />

          <div className="gterp-hero-floating">
            <div className="gterp-floating-heading">
              <span className="gterp-live-dot" />
              Trading Operations
            </div>

            <div className="gterp-floating-row">
              <ShoppingCart size={17} />
              <span>Sales & Orders</span>
              <ArrowUpRight size={14} />
            </div>
            <div className="gterp-floating-row">
              <ClipboardList size={17} />
              <span>Purchases</span>
              <ArrowUpRight size={14} />
            </div>
            <div className="gterp-floating-row">
              <Boxes size={17} />
              <span>Inventory</span>
              <ArrowUpRight size={14} />
            </div>
            <div className="gterp-floating-row">
              <Calculator size={17} />
              <span>Accounts</span>
              <ArrowUpRight size={14} />
            </div>
          </div>
        </div>
      </div>

      <div className="gterp-hero-wave" />
    </section>
  );
}

function TradingHighlights() {
  return (
    <section className="gterp-highlights">
      <div className="gterp-container gterp-highlights-grid">
        {highlights.map((item) => {
          const Icon = item.icon;

          return (
            <div className="gterp-highlight" key={item.title}>
              <div className="gterp-highlight-icon">
                <Icon size={31} strokeWidth={1.7} />
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function TradingOverview() {
  return (
    <section className="gterp-overview gterp-section">
      <div className="gterp-container gterp-overview-grid">
        <div className="gterp-dashboard-visual">
          <div className="gterp-dashboard-window">
            <div className="gterp-dashboard-top">
              <div className="gterp-dashboard-brand">
                <span>e</span>Bizz
              </div>
              <div className="gterp-dashboard-dots">
                <i />
                <i />
                <i />
              </div>
            </div>

            <div className="gterp-dashboard-body">
              <aside className="gterp-dashboard-sidebar">
                <span className="active">Overview</span>
                <span>Sales</span>
                <span>Purchases</span>
                <span>Inventory</span>
                <span>Accounts</span>
                <span>Reports</span>
              </aside>

              <div className="gterp-dashboard-main">
                <strong>Business Overview</strong>

                <div className="gterp-dashboard-stats">
                  <div>
                    <small>Sales</small>
                    <b>Sales</b>
                  </div>
                  <div>
                    <small>Purchases</small>
                    <b>Purchase</b>
                  </div>
                  <div>
                    <small>Inventory</small>
                    <b>Stock</b>
                  </div>
                </div>

                <div className="gterp-dashboard-charts">
                  <div className="gterp-chart-panel">
                    <small>Business Reports</small>
                    <div className="gterp-chart-bars">
                      {[35, 55, 42, 72, 58, 88, 66].map((height, i) => (
                        <i key={i} style={{ height: `${height}%` }} />
                      ))}
                    </div>
                  </div>

                  <div className="gterp-chart-panel">
                    <small>Stock Overview</small>
                    <div className="gterp-donut">
                      <span />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="gterp-dashboard-caption">
            <ChartNoAxesCombined size={18} />
            Business management overview
          </div>
        </div>

        <div className="gterp-overview-copy">
          <span className="gterp-section-label">PRODUCT OVERVIEW</span>

          <h2>
            Manage Your Trading Business
            <span> More Efficiently</span>
          </h2>

          <p>
            General Trading ERP is designed to help trading companies manage
            purchasing, sales, inventory, accounting and warehouse activities
            through an integrated business management solution.
          </p>

          <ul className="gterp-check-list">
            <li>
              <CheckCircle2 /> Manage complete trading operations
            </li>
            <li>
              <CheckCircle2 /> Organise stock and product information
            </li>
            <li>
              <CheckCircle2 /> Manage customer and supplier activities
            </li>
            <li>
              <CheckCircle2 /> Access financial and stock reports
            </li>
          </ul>

          <Link to="/contact" className="gterp-text-link">
            Discuss Your Requirements
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TradingFeatures() {
  const featureCards = [
    { icon: ShoppingCart, title: "Sales Management" },
    { icon: ClipboardList, title: "Purchase Management" },
    { icon: Boxes, title: "Inventory Control" },
    { icon: Users, title: "Customer Management" },
    { icon: FileText, title: "GST & Accounting" },
    { icon: ChartNoAxesCombined, title: "Financial Reporting" },
    { icon: GitBranch, title: "Multi Branch Management" },
  ];

  return (
    <section className="gterp-features gterp-section" id="gterp-features">
      <div className="gterp-container">
        <div className="gterp-section-heading">
          <span className="gterp-section-label">KEY FEATURES</span>
          <h2>
            Powerful Features for
            <span> Trading Operations</span>
          </h2>
          <p>
            Manage key business activities through connected ERP features.
          </p>
        </div>

        <div className="gterp-feature-grid">
          {featureCards.map((feature) => {
            const Icon = feature.icon;

            return (
              <div className="gterp-feature-card" key={feature.title}>
                <div className="gterp-feature-icon">
                  <Icon size={27} />
                </div>
                <h3>{feature.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TradingModules() {
  return (
    <section className="gterp-modules gterp-section">
      <div className="gterp-container gterp-modules-grid">
        <div className="gterp-modules-copy">
          <span className="gterp-section-label">ERP MODULES</span>
          <h2>Complete Trading ERP Modules</h2>

          <div className="gterp-module-list">
            {featureGroups.map((group) => {
              const Icon = group.icon;

              return (
                <div className="gterp-module-row" key={group.title}>
                  <span>
                    <Icon size={17} />
                  </span>
                  <strong>{group.title}</strong>
                  <ArrowUpRight size={15} />
                </div>
              );
            })}
          </div>
        </div>

        <div className="gterp-module-details">
          <span className="gterp-section-label">WHAT YOU CAN MANAGE</span>

          <h2>Business Activities in One Place</h2>

          <div className="gterp-detail-groups">
            {featureGroups.map((group) => {
              const Icon = group.icon;

              return (
                <article className="gterp-detail-card" key={group.number}>
                  <div className="gterp-detail-heading">
                    <span className="gterp-detail-icon">
                      <Icon size={20} />
                    </span>
                    <div>
                      <small>MODULE {group.number}</small>
                      <h3>{group.title}</h3>
                    </div>
                  </div>

                  <p>{group.description}</p>

                  <ul>
                    {group.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={14} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TradingBenefits() {
  return (
    <section className="gterp-benefits gterp-section">
      <div className="gterp-container gterp-benefits-grid">
        <div>
          <span className="gterp-section-label">BUSINESS BENEFITS</span>
          <h2>
            Why Choose eBizz
            <span> General Trading ERP?</span>
          </h2>
          <p>
            Bring important trading activities together with a business
            management solution designed around purchasing, sales, inventory
            and accounting requirements.
          </p>
        </div>

        <div className="gterp-benefit-list">
          {benefits.map((benefit) => (
            <div className="gterp-benefit-item" key={benefit}>
              <CheckCircle2 size={18} />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TradingIndustries() {
  return (
    <section className="gterp-industries gterp-section">
      <div className="gterp-container">
        <div className="gterp-section-heading">
          <span className="gterp-section-label">SUITABLE INDUSTRIES</span>
          <h2>
            Designed for Trading
            <span> Business Requirements</span>
          </h2>
          <p>
            Business management support for trading, retail, wholesale and
            inventory focused operations.
          </p>
        </div>

        <div className="gterp-industry-grid">
          {industries.map((industry) => (
            <article className="gterp-industry-card" key={industry.title}>
              <img src={industry.image} alt={industry.title} loading="lazy" />
              <div>
                <h3>{industry.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TradingWorkflow() {
  const steps = [
    { icon: ClipboardList, title: "Purchases" },
    { icon: Boxes, title: "Stock & Inventory" },
    { icon: ShoppingCart, title: "Sales & Billing" },
    { icon: Calculator, title: "Accounts & Reports" },
  ];

  return (
    <section className="gterp-workflow gterp-section">
      <div className="gterp-container gterp-workflow-inner">
        <div className="gterp-workflow-copy">
          <span className="gterp-section-label">CONNECTED OPERATIONS</span>
          <h2>
            Your Trading Operations
            <span> in One Platform</span>
          </h2>
          <p>
            Manage purchase, stock, sales and accounting activities as part
            of your trading business workflow.
          </p>
        </div>

        <div className="gterp-workflow-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <React.Fragment key={step.title}>
                <div className="gterp-workflow-step">
                  <span>
                    <Icon size={27} />
                  </span>
                  <strong>{step.title}</strong>
                </div>

                {index !== steps.length - 1 && (
                  <ArrowRight className="gterp-workflow-arrow" size={19} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TradingFAQs() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <section className="gterp-faq gterp-section">
      <div className="gterp-container gterp-faq-grid">
        <div className="gterp-faq-copy">
          <span className="gterp-section-label">FREQUENTLY ASKED QUESTIONS</span>
          <h2>
            Have Questions?
            <span> We Have Answers.</span>
          </h2>
          <p>
            Find answers to common questions about General Trading ERP.
          </p>

          <img
            src="/images/products/general-trading.webp"
            alt="Trading business professional in a warehouse"
            loading="lazy"
          />
        </div>

        <div className="gterp-faq-list">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;

            return (
              <div
                className={`gterp-faq-item ${isOpen ? "is-open" : ""}`}
                key={faq.question}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveFaq(isOpen ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <ChevronDown size={18} />
                </button>

                {isOpen && <p>{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TradingCTA() {
  return (
    <section className="gterp-cta">
      <div className="gterp-container gterp-cta-inner">
        <div className="gterp-cta-title">
          <span className="gterp-cta-icon">
            <Package size={29} />
          </span>
          <h2>
            Ready to Streamline
            <span> Your Trading Business?</span>
          </h2>
        </div>

        <div className="gterp-cta-content">
          <p>
            Request a General Trading ERP demo and discuss your business
            requirements with the eBizz team.
          </p>

          <Link to="/contact" className="gterp-btn-primary">
            Request a Demo
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
      <div className="gterp-cta-gold-line" />
    </section>
  );
}

export default function GeneralTradingERP() {
  return (
    <main className="gterp-page">
      <TradingHero />
      <TradingHighlights />
      <TradingOverview />
      <TradingFeatures />
      <TradingModules />
      <TradingBenefits />
      <TradingIndustries />
      <TradingWorkflow />
      <TradingFAQs />
      <TradingCTA />
    </main>
  );
}
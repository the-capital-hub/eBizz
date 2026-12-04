import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  ShoppingCart,
  Layers3,
  Users,
  Store,
  ReceiptText,
  Package,
  Utensils,
  Percent,
  ChartNoAxesCombined,
  Settings,
  ClipboardList,
  QrCode,
  Monitor,
  Table2,
  ChefHat,
  CreditCard,
  Warehouse,
  BarChart3,
} from "lucide-react";
import "./RetailPOS.css";

const highlights = [
  {
    icon: <ShoppingCart />,
    title: "Fast & Easy Billing",
    text: "Quick billing and sales processing",
  },
  {
    icon: <Layers3 />,
    title: "Inventory Control",
    text: "Manage stock and inventory",
  },
  {
    icon: <Users />,
    title: "Customer Management",
    text: "Organise customer information",
  },
  {
    icon: <Store />,
    title: "Multi Branch Management",
    text: "Manage multiple business locations",
  },
];

const features = [
  {
    icon: <ReceiptText />,
    title: "Quick POS Billing",
    text: "Create customer bills through a quick billing process.",
  },
  {
    icon: <CreditCard />,
    title: "GST Invoices & Payments",
    text: "Generate GST invoices and manage multiple payment methods.",
  },
  {
    icon: <Package />,
    title: "Product & Stock Management",
    text: "Manage products, stock tracking and stock updates.",
  },
  {
    icon: <Warehouse />,
    title: "Low Stock Monitoring",
    text: "Monitor low stock and keep purchase updates organised.",
  },
  {
    icon: <Table2 />,
    title: "Table Management",
    text: "Manage restaurant tables and dining operations.",
  },
  {
    icon: <ChefHat />,
    title: "Kitchen Order Tickets",
    text: "Manage Kitchen Order Tickets (KOT) for restaurant orders.",
  },
  {
    icon: <QrCode />,
    title: "QR Ordering & Self Ordering",
    text: "Support QR code ordering and self ordering kiosks.",
  },
  {
    icon: <ChartNoAxesCombined />,
    title: "Sales & Business Reports",
    text: "Review daily sales and product wise sales reports.",
  },
];

const businessTypes = [
  {
    icon: <Store />,
    title: "Retail Stores",
    text: "Supermarkets, grocery stores and retail outlets",
  },
  {
    icon: <Utensils />,
    title: "Restaurants",
    text: "Restaurants, cafes and food outlets",
  },
  {
    icon: <ShoppingCart />,
    title: "Supermarkets",
    text: "Manage billing, products and store inventory",
  },
  {
    icon: <Warehouse />,
    title: "Wholesale Shops",
    text: "Manage sales and stock operations",
  },
];

const workflow = [
  {
    icon: <ReceiptText />,
    title: "Create Bill",
    text: "Generate customer bills and process sales.",
  },
  {
    icon: <Package />,
    title: "Update Inventory",
    text: "Track products and stock updates.",
  },
  {
    icon: <Users />,
    title: "Manage Customers",
    text: "Organise customer details and transactions.",
  },
  {
    icon: <BarChart3 />,
    title: "Track Sales",
    text: "Review sales and product reports.",
  },
];

const faqs = [
  {
    question: "Can eBizz POS be used for retail stores and restaurants?",
    answer:
      "Yes. eBizz POS is designed for retail and restaurant operations. The listed POS capabilities include restaurant features such as table management and Kitchen Order Tickets.",
  },
  {
    question: "Does the POS software support GST invoices?",
    answer:
      "Yes. GST invoices are included in the Billing and Sales features.",
  },
  {
    question: "Can I manage product inventory?",
    answer:
      "Yes. Product management, stock tracking, low stock monitoring, and purchase and stock updates are included.",
  },
  {
    question: "Does it support restaurant table management and KOT?",
    answer:
      "Yes. Restaurant POS features include table management and Kitchen Order Tickets (KOT).",
  },
  {
    question: "Can customers order using QR codes?",
    answer:
      "Yes. QR code ordering and self ordering kiosk functionality are included in the Restaurant POS feature list.",
  },
  {
    question: "Can I view sales reports?",
    answer:
      "Yes. The listed business management features include daily sales reports and product wise sales reports.",
  },
];

export default function RetailPOS() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="rpos-page">
      {/* HERO */}
      <section className="rpos-hero">
        <div className="rpos-hero-shade" />
        <div className="rpos-container rpos-hero-inner">
          <nav className="rpos-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} />
            <Link to="/products">Products</Link>
            <ChevronRight size={13} />
            <span>Retail POS Billing Software</span>
          </nav>

          <div className="rpos-hero-copy">
            <div className="rpos-eyebrow">
              <span />
              RETAIL POS BILLING SOFTWARE
              <span />
            </div>
            <h1>
              Retail POS
              <strong>Billing Software</strong>
            </h1>
            <p>
              Make billing faster, manage inventory, track sales, and streamline
              customer transactions with eBizz POS Billing Software.
            </p>
            <div className="rpos-hero-actions">
              <Link to="/contact" className="rpos-button rpos-button-gold">
                Request a Demo <ArrowRight size={17} />
              </Link>
              <a href="#rpos-features" className="rpos-button rpos-button-outline">
                Explore Features
              </a>
            </div>
          </div>
        </div>
        <div className="rpos-gold-wave" />
      </section>

      {/* HIGHLIGHTS */}
      <section className="rpos-highlights">
        <div className="rpos-container rpos-highlights-grid">
          {highlights.map((item) => (
            <div className="rpos-highlight" key={item.title}>
              <div className="rpos-highlight-icon">{item.icon}</div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="rpos-overview rpos-section">
        <div className="rpos-container rpos-overview-grid">
          <div className="rpos-dashboard-visual">
            <img
              src="/images/products/retail-pos-dashboard.webp"
              alt="Retail POS billing software dashboard"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement.classList.add("rpos-dashboard-fallback");
              }}
            />
            <div className="rpos-dashboard-caption">
              <span className="rpos-caption-icon"><Monitor size={22} /></span>
              <span>
                <strong>eBizz POS Dashboard</strong>
                <small>Billing, inventory and sales management</small>
              </span>
            </div>
          </div>

          <div className="rpos-overview-copy">
            <div className="rpos-section-label">OVERVIEW</div>
            <h2>
              Simplify Your Retail & Restaurant
              <span> Operations</span>
            </h2>
            <p>
              Make billing faster, manage inventory, track sales, and streamline
              customer transactions with eBizz POS Billing Software.
            </p>
            <ul className="rpos-check-list">
              <li><CheckCircle2 /> Quick billing and GST invoices</li>
              <li><CheckCircle2 /> Product and stock management</li>
              <li><CheckCircle2 /> Restaurant ordering and table management</li>
              <li><CheckCircle2 /> Daily and product wise sales reports</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="rpos-features rpos-section" id="rpos-features">
        <div className="rpos-container">
          <div className="rpos-section-heading">
            <div className="rpos-section-label">KEY FEATURES</div>
            <h2>Everything You Need in a <span>Retail POS</span></h2>
            <p>
              Manage billing, inventory, restaurant orders and business
              activities through one POS solution.
            </p>
          </div>

          <div className="rpos-feature-grid">
            {features.map((item, index) => (
              <article className="rpos-feature-card" key={item.title}>
                <div className="rpos-feature-icon">{item.icon}</div>
                <div className="rpos-feature-copy">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <span className="rpos-feature-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHO CAN USE */}
      <section className="rpos-businesses rpos-section">
        <div className="rpos-container rpos-business-layout">
          <div className="rpos-business-intro">
            <div className="rpos-section-label">WHO CAN USE OUR POS?</div>
            <h2>
              A Flexible Solution for
              <span> Different Businesses</span>
            </h2>
            <p>
              eBizz POS is designed for retail stores, restaurants and other
              point of sale operations.
            </p>
          </div>

          <div className="rpos-business-grid">
            {businessTypes.map((item, index) => (
              <article className="rpos-business-card" key={item.title}>
                <div className={`rpos-business-image rpos-business-image-${index + 1}`}>
                  <span className="rpos-business-image-icon">{item.icon}</span>
                </div>
                <div className="rpos-business-card-copy">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="rpos-workflow rpos-section">
        <div className="rpos-container rpos-workflow-layout">
          <div className="rpos-workflow-intro">
            <div className="rpos-section-label">HOW IT WORKS</div>
            <h2>
              From Billing to
              <span> Business Insights</span>
            </h2>
            <p>
              A connected POS workflow to manage your retail or restaurant
              business operations.
            </p>
          </div>

          <div className="rpos-workflow-steps">
            {workflow.map((item, index) => (
              <React.Fragment key={item.title}>
                <div className="rpos-workflow-step">
                  <div className="rpos-workflow-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                {index < workflow.length - 1 && (
                  <ArrowRight className="rpos-workflow-arrow" size={21} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="rpos-faq rpos-section">
        <div className="rpos-container rpos-faq-layout">
          <div className="rpos-faq-intro">
            <div className="rpos-section-label">FREQUENTLY ASKED QUESTIONS</div>
            <h2>
              Got Questions?
              <span> We Have Answers.</span>
            </h2>
            <p>
              Find answers to common questions about eBizz Retail POS Billing
              Software.
            </p>
          </div>

          <div className="rpos-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <article
                  className={`rpos-faq-item ${isOpen ? "is-open" : ""}`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="rpos-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown size={19} />
                  </button>
                  {isOpen && <div className="rpos-faq-answer">{faq.answer}</div>}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rpos-final-cta">
        <div className="rpos-container">
          <div className="rpos-final-cta-box">
            <div className="rpos-final-cta-copy">
              <div className="rpos-section-label">LET'S GET STARTED</div>
              <h2>
                Ready to Upgrade Your
                <span> Store Operations?</span>
              </h2>
            </div>
            <div className="rpos-final-cta-action">
              <p>
                Book a free demo and see how eBizz POS can simplify your billing
                and business management.
              </p>
              <Link to="/contact" className="rpos-button rpos-button-gold">
                Request a Demo <ArrowRight size={17} />
              </Link>
            </div>
            <div className="rpos-cta-decoration" aria-hidden="true">
              <ShoppingCart />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ChevronRight, ChevronDown, CheckCircle2,
  Calculator, Boxes, ShoppingCart, ReceiptText, FileText,
  Wallet, Landmark, Warehouse, ArrowLeftRight, Package,
  BarChart3, Truck, Factory, Store, Building2, TrendingUp,
  ClipboardList, ChartNoAxesCombined
} from "lucide-react";
import "./AccountingInventory.css";

const highlights = [
  { icon: <Calculator />, title: "Integrated Accounting", text: "Manage financial transactions and records" },
  { icon: <Boxes />, title: "Inventory Control", text: "Monitor stock and warehouse activity" },
  { icon: <ShoppingCart />, title: "Purchase & Sales", text: "Organise purchase and sales records" },
  { icon: <ChartNoAxesCombined />, title: "Business Reports", text: "Review financial and inventory reports" },
];

const accountingFeatures = [
  { icon: <Calculator />, title: "GST Accounting", text: "Manage accounting records with GST accounting." },
  { icon: <ReceiptText />, title: "Sales Invoices", text: "Create and manage sales invoices." },
  { icon: <FileText />, title: "Purchase Bills", text: "Maintain purchase bills and records." },
  { icon: <Wallet />, title: "Payment Receipts", text: "Record and manage payment receipts." },
  { icon: <Landmark />, title: "Expense Management", text: "Maintain business expense records." },
  { icon: <BarChart3 />, title: "Financial Statements", text: "Review financial statements and business accounts." },
  { icon: <UsersIcon />, title: "Customer & Supplier Ledgers", text: "Manage customer and supplier ledger records." },
  { icon: <FileText />, title: "Tax Reports", text: "Access tax reports for accounting records." },
];

const inventoryFeatures = [
  { icon: <Package />, title: "Product Management", text: "Organise product information and records." },
  { icon: <Boxes />, title: "Stock Monitoring", text: "Monitor stock movements and available inventory." },
  { icon: <Warehouse />, title: "Warehouse Management", text: "Manage warehouse related inventory." },
  { icon: <ArrowLeftRight />, title: "Stock Transfers", text: "Record stock transfers between locations." },
  { icon: <ChartNoAxesCombined />, title: "Stock Valuation", text: "Review the value of inventory stock." },
  { icon: <ShoppingCart />, title: "Purchase Tracking", text: "Track purchases connected with inventory." },
  { icon: <ClipboardList />, title: "Stock Adjustment", text: "Maintain stock adjustment records." },
  { icon: <BarChart3 />, title: "Inventory Reports", text: "Review inventory reports and stock information." },
];

const benefits = [
  { icon: <Calculator />, title: "Connected Financial Records", text: "Manage accounting transactions and financial records in one place." },
  { icon: <Boxes />, title: "Organised Stock Information", text: "Keep product, stock and warehouse records organised." },
  { icon: <ShoppingCart />, title: "Purchase Record Management", text: "Maintain purchase bills and purchase tracking information." },
  { icon: <ChartNoAxesCombined />, title: "Clearer Business Reporting", text: "Review financial statements, tax reports and inventory reports." },
];

const industries = [
  { icon: <Truck />, title: "Trading & Distribution", text: "Manage purchase, sales and stock records." },
  { icon: <Factory />, title: "Manufacturing", text: "Organise inventory and financial records." },
  { icon: <Store />, title: "Retail & Wholesale", text: "Manage products, stock and sales invoices." },
  { icon: <Warehouse />, title: "Warehousing & Stock", text: "Manage warehouse activity and stock transfers." },
];

const faqs = [
  {
    question: "Can I manage both accounts and inventory in one system?",
    answer: "The solution brings accounting and inventory management tools together, including financial transactions, stock movements, purchase records and sales activities.",
  },
  {
    question: "Does the software support GST accounting?",
    answer: "Yes. GST accounting and tax reports are included in the accounting feature list.",
  },
  {
    question: "Can I manage sales invoices and purchase bills?",
    answer: "Yes. Sales invoices and purchase bills are included accounting features.",
  },
  {
    question: "Can I track stock and manage warehouses?",
    answer: "Yes. Inventory features include stock monitoring, warehouse management, stock transfers and stock adjustments.",
  },
  {
    question: "Does the system provide financial and inventory reports?",
    answer: "Yes. The listed features include financial statements, tax reports and inventory reports.",
  },
  {
    question: "Can I manage customer and supplier ledgers?",
    answer: "Yes. Customer and supplier ledgers are included in the accounting feature list.",
  },
];

function UsersIcon() {
  return <Building2 />;
}

export default function AccountingInventory() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="ai-page">
      {/* HERO */}
      <section className="ai-hero">
        <div className="ai-hero-overlay" />
        <div className="ai-container ai-hero-inner">
          <nav className="ai-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><ChevronRight size={13} />
            <Link to="/products">Products</Link><ChevronRight size={13} />
            <span>Accounting &amp; Inventory Management</span>
          </nav>

          <div className="ai-hero-copy">
            <div className="ai-eyebrow"><span /> ACCOUNTING &amp; INVENTORY MANAGEMENT <span /></div>
            <h1>Accounting &amp; Inventory <strong>Management Software</strong></h1>
            <p>
              Manage financial transactions, stock movements, purchase records,
              and sales activities with integrated accounting and inventory
              management tools.
            </p>
            <div className="ai-hero-actions">
              <Link to="/contact" className="ai-button ai-button-gold">
                Talk to Our Software Experts <ArrowRight size={17} />
              </Link>
              <a href="#ai-features" className="ai-button ai-button-outline">Explore Features</a>
            </div>
          </div>
        </div>
        <div className="ai-gold-wave" />
      </section>

      {/* HIGHLIGHTS */}
      <section className="ai-highlights">
        <div className="ai-container ai-highlights-grid">
          {highlights.map((item) => (
            <div className="ai-highlight" key={item.title}>
              <div className="ai-highlight-icon">{item.icon}</div>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="ai-overview ai-section">
        <div className="ai-container ai-overview-grid">
          <div className="ai-overview-visual">
            <img
              src="/images/products/accounting-inventory-overview.webp"
              alt="Accounting and inventory management software workspace"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement.classList.add("ai-overview-fallback");
              }}
            />
            <div className="ai-visual-caption">
              <span className="ai-caption-icon"><Calculator size={22} /></span>
              <span><strong>eBizz Accounting &amp; Inventory</strong><small>Financial and stock management</small></span>
            </div>
          </div>

          <div className="ai-overview-copy">
            <div className="ai-section-label">OVERVIEW</div>
            <h2>Complete Financial &amp; <span>Inventory Control</span></h2>
            <p>
              Manage financial transactions, stock movements, purchase records,
              and sales activities with integrated accounting and inventory
              management tools.
            </p>
            <ul className="ai-check-list">
              <li><CheckCircle2 /> Manage GST accounting and financial records</li>
              <li><CheckCircle2 /> Monitor stock, warehouses and stock transfers</li>
              <li><CheckCircle2 /> Organise purchase and sales records</li>
              <li><CheckCircle2 /> Review financial and inventory reports</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ACCOUNTING FEATURES */}
      <section className="ai-features ai-section" id="ai-features">
        <div className="ai-container">
          <div className="ai-section-heading">
            <div className="ai-section-label">ACCOUNTING FEATURES</div>
            <h2>Manage Your <span>Financial Operations</span></h2>
            <p>Maintain accounting transactions, invoices, bills, ledgers and tax records.</p>
          </div>
          <div className="ai-feature-grid">
            {accountingFeatures.map((item, index) => (
              <article className="ai-feature-card" key={item.title}>
                <div className="ai-feature-icon">{item.icon}</div>
                <div className="ai-feature-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
                <span className="ai-feature-index">{String(index + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INVENTORY FEATURES */}
      <section className="ai-inventory ai-section">
        <div className="ai-container">
          <div className="ai-section-heading">
            <div className="ai-section-label">INVENTORY FEATURES</div>
            <h2>Stay in Control of <span>Your Inventory</span></h2>
            <p>Manage products, stock movements, warehouses, purchases and inventory records.</p>
          </div>
          <div className="ai-feature-grid">
            {inventoryFeatures.map((item, index) => (
              <article className="ai-feature-card" key={item.title}>
                <div className="ai-feature-icon">{item.icon}</div>
                <div className="ai-feature-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
                <span className="ai-feature-index">{String(index + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="ai-benefits ai-section">
        <div className="ai-container ai-benefits-layout">
          <div className="ai-benefits-intro">
            <div className="ai-section-label">BUSINESS BENEFITS</div>
            <h2>Bring Accounts and Inventory <span>Together</span></h2>
            <p>A connected view of financial transactions, purchase records, sales activities and stock information.</p>
          </div>
          <div className="ai-benefit-grid">
            {benefits.map((item) => (
              <article className="ai-benefit-card" key={item.title}>
                <span className="ai-benefit-icon">{item.icon}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="ai-industries ai-section">
        <div className="ai-container ai-industries-layout">
          <div className="ai-industries-intro">
            <div className="ai-section-label">IDEAL FOR</div>
            <h2>Designed for Different <span>Business Types</span></h2>
            <p>Accounting and inventory tools for businesses that manage financial records, purchases, sales and stock.</p>
          </div>
          <div className="ai-industry-grid">
            {industries.map((item) => (
              <article className="ai-industry-card" key={item.title}>
                <div className="ai-industry-icon">{item.icon}</div>
                <div className="ai-industry-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ai-faq ai-section">
        <div className="ai-container ai-faq-layout">
          <div className="ai-faq-intro">
            <div className="ai-section-label">FREQUENTLY ASKED QUESTIONS</div>
            <h2>Got Questions? <span>We Have Answers.</span></h2>
            <p>Find answers to common questions about eBizz Accounting &amp; Inventory Management.</p>
          </div>
          <div className="ai-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <article className={`ai-faq-item ${isOpen ? "is-open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="ai-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span>{faq.question}</span><ChevronDown size={19} />
                  </button>
                  {isOpen && <div className="ai-faq-answer">{faq.answer}</div>}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ai-final-cta">
        <div className="ai-container">
          <div className="ai-final-cta-box">
            <div className="ai-final-cta-copy">
              <div className="ai-section-label">LET'S GET STARTED</div>
              <h2>Ready to Take Control of <span>Your Accounts and Inventory?</span></h2>
            </div>
            <div className="ai-final-cta-action">
              <p>Talk to our software experts about your accounting and inventory management requirements.</p>
              <Link to="/contact" className="ai-button ai-button-gold">
                Talk to Our Software Experts <ArrowRight size={17} />
              </Link>
            </div>
            <div className="ai-cta-decoration" aria-hidden="true"><Boxes /></div>
          </div>
        </div>
      </section>
    </main>
  );
}

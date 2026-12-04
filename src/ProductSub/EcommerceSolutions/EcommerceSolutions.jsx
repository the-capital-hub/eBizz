import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ChevronRight, ChevronDown, CheckCircle2,
  ShoppingCart, Layers3, CreditCard, Package, Users,
  Tag, BarChart3, Settings, Globe2, ClipboardList,
  Store, Boxes, Truck, Shirt, Sofa, Monitor, Building2
} from "lucide-react";
import "./EcommerceSolutions.css";

const highlights = [
  { icon: <Store />, title: "Customizable Online Store", text: "Create your online store" },
  { icon: <Layers3 />, title: "Product Catalogue", text: "Organise products and categories" },
  { icon: <CreditCard />, title: "Payment Integration", text: "Connect secure payment gateways" },
  { icon: <Package />, title: "Order Management", text: "Manage customer orders" },
  { icon: <BarChart3 />, title: "Sales Reports", text: "Review online sales activity" },
];

const features = [
  { icon: <Store />, title: "Customizable Online Store", text: "Create an online store that represents your business." },
  { icon: <Layers3 />, title: "Product Catalogue", text: "Display and organise products in an online catalogue." },
  { icon: <Tag />, title: "Product Categories", text: "Organise products into relevant categories." },
  { icon: <ShoppingCart />, title: "Shopping Cart", text: "Allow customers to add products before checkout." },
  { icon: <CreditCard />, title: "Payment Gateway Integration", text: "Connect a payment gateway for online transactions." },
  { icon: <Package />, title: "Order Management", text: "Manage customer orders through your online store." },
  { icon: <Users />, title: "Customer Accounts", text: "Provide customer accounts for online shopping." },
  { icon: <Boxes />, title: "Inventory Synchronization", text: "Connect online sales with inventory information." },
  { icon: <ClipboardList />, title: "Product Management", text: "Manage product information for your store." },
  { icon: <BarChart3 />, title: "Sales Reports", text: "Review sales information through reports." },
  { icon: <Settings />, title: "Website Administration", text: "Manage your eCommerce website administration." },
];

const benefits = [
  { icon: <Globe2 />, title: "Sell Products Online", text: "Make your products available through an online store." },
  { icon: <Package />, title: "Manage Orders Efficiently", text: "Organise customer orders through order management." },
  { icon: <Boxes />, title: "Connect Online Sales with Inventory", text: "Keep online sales connected with inventory information." },
  { icon: <ShoppingCart />, title: "Convenient Shopping Experience", text: "Provide customers with a convenient online shopping experience." },
  { icon: <TrendingIcon />, title: "Expand Your Business Reach", text: "Reach customers through your digital storefront." },
];

const industries = [
  { icon: <Shirt />, title: "Fashion & Apparel", text: "Showcase products through an online catalogue." },
  { icon: <Sofa />, title: "Furniture & Home Decor", text: "Present furniture and home products online." },
  { icon: <Monitor />, title: "Electronics & Gadgets", text: "Organise electronic products and categories." },
  { icon: <Truck />, title: "Wholesale & Distribution", text: "Support online product and order management." },
];

const workflow = [
  { icon: <Store />, title: "Create Your Store", text: "Set up your online storefront." },
  { icon: <Layers3 />, title: "List Products", text: "Add products and categories." },
  { icon: <CreditCard />, title: "Accept Payments", text: "Connect online payment options." },
  { icon: <Package />, title: "Manage Orders", text: "Manage customer orders." },
  { icon: <BarChart3 />, title: "Review Sales", text: "Use sales reports to review activity." },
];

const faqs = [
  {
    question: "Can I create a customized online store with eBizz?",
    answer: "Yes. Customizable online store functionality is included in the eBizz eCommerce feature list.",
  },
  {
    question: "Can I organise products into categories?",
    answer: "Yes. The solution includes product catalogue and product category features.",
  },
  {
    question: "Does eBizz eCommerce support online payments?",
    answer: "The listed features include secure payment gateway integration for online payments.",
  },
  {
    question: "Can I manage customer orders?",
    answer: "Yes. Order management is included among the eCommerce features.",
  },
  {
    question: "Can online sales connect with inventory?",
    answer: "Yes. Inventory synchronization is included to connect online sales with inventory information.",
  },
  {
    question: "Can I review online sales?",
    answer: "Yes. Sales reports are included in the eCommerce feature list.",
  },
];

function TrendingIcon() {
  return <BarChart3 />;
}

export default function EcommerceSolutions() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="ecom-page">
      {/* HERO */}
      <section className="ecom-hero">
        <div className="ecom-hero-overlay" />
        <div className="ecom-container ecom-hero-inner">
          <nav className="ecom-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><ChevronRight size={13} />
            <Link to="/products">Products</Link><ChevronRight size={13} />
            <span>eCommerce Solutions</span>
          </nav>

          <div className="ecom-hero-copy">
            <div className="ecom-eyebrow"><span /> ECOMMERCE SOLUTIONS <span /></div>
            <h1>Build, Manage and <strong>Grow Your Online Business</strong></h1>
            <p>
              Expand your business digitally with an eCommerce website
              integrated with your business operations.
            </p>
            <div className="ecom-hero-actions">
              <Link to="/contact" className="ecom-button ecom-button-gold">
                Build Your eCommerce Store <ArrowRight size={17} />
              </Link>
              <a href="#ecom-features" className="ecom-button ecom-button-outline">
                Explore Features
              </a>
            </div>
          </div>
        </div>
        <div className="ecom-gold-wave" />
      </section>

      {/* HIGHLIGHTS */}
      <section className="ecom-highlights">
        <div className="ecom-container ecom-highlights-grid">
          {highlights.map((item) => (
            <div className="ecom-highlight" key={item.title}>
              <div className="ecom-highlight-icon">{item.icon}</div>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="ecom-overview ecom-section">
        <div className="ecom-container ecom-overview-grid">
          <div className="ecom-overview-visual">
            <img
              src="/images/products/ecommerce-dashboard.webp"
              alt="eBizz eCommerce dashboard displayed on a laptop"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.parentElement.classList.add("ecom-overview-fallback");
              }}
            />
            <div className="ecom-visual-caption">
              <span className="ecom-caption-icon"><ShoppingCart size={22} /></span>
              <span><strong>eBizz eCommerce Solutions</strong><small>Online store and business operations</small></span>
            </div>
          </div>

          <div className="ecom-overview-copy">
            <div className="ecom-section-label">OVERVIEW</div>
            <h2>Take Your Business Online with <span>eBizz eCommerce</span></h2>
            <p>
              Expand your business digitally with an eCommerce website
              integrated with your business operations.
            </p>
            <ul className="ecom-check-list">
              <li><CheckCircle2 /> Create a customizable online store</li>
              <li><CheckCircle2 /> Organise product catalogues and categories</li>
              <li><CheckCircle2 /> Manage shopping carts, payments and orders</li>
              <li><CheckCircle2 /> Connect online sales with inventory</li>
              <li><CheckCircle2 /> Review sales through reports</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="ecom-features ecom-section" id="ecom-features">
        <div className="ecom-container">
          <div className="ecom-section-heading">
            <div className="ecom-section-label">KEY FEATURES</div>
            <h2>Everything You Need to Run an <span>Online Store</span></h2>
            <p>Manage your online storefront, products, customers, orders and sales from connected eCommerce tools.</p>
          </div>
          <div className="ecom-feature-grid">
            {features.map((item, index) => (
              <article className="ecom-feature-card" key={item.title}>
                <div className="ecom-feature-icon">{item.icon}</div>
                <div className="ecom-feature-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
                <span className="ecom-feature-index">{String(index + 1).padStart(2, "0")}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="ecom-benefits ecom-section">
        <div className="ecom-container ecom-benefits-layout">
          <div className="ecom-benefits-intro">
            <div className="ecom-section-label">BUSINESS BENEFITS</div>
            <h2>Grow Your Business with <span>Connected eCommerce</span></h2>
            <p>Bring your online store and business operations closer together with an integrated eCommerce solution.</p>
          </div>
          <div className="ecom-benefit-grid">
            {benefits.map((item) => (
              <article className="ecom-benefit-card" key={item.title}>
                <span className="ecom-benefit-icon">{item.icon}</span>
                <div><h3>{item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="ecom-industries ecom-section">
        <div className="ecom-container ecom-industries-layout">
          <div className="ecom-industries-intro">
            <div className="ecom-section-label">IDEAL FOR</div>
            <h2>Businesses Taking Their Products <span>Online</span></h2>
            <p>A flexible eCommerce solution for businesses looking to present and sell products online.</p>
          </div>
          <div className="ecom-industry-grid">
            {industries.map((item) => (
              <article className="ecom-industry-card" key={item.title}>
                <div className="ecom-industry-icon">{item.icon}</div>
                <div className="ecom-industry-copy"><h3>{item.title}</h3><p>{item.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="ecom-workflow ecom-section">
        <div className="ecom-container ecom-workflow-layout">
          <div className="ecom-workflow-intro">
            <div className="ecom-section-label">HOW IT WORKS</div>
            <h2>From Store Setup to <span>Online Sales</span></h2>
            <p>Bring your storefront, product catalogue, payments and order management into one connected process.</p>
          </div>
          <div className="ecom-workflow-steps">
            {workflow.map((item, index) => (
              <React.Fragment key={item.title}>
                <div className="ecom-workflow-step">
                  <div className="ecom-workflow-icon">{item.icon}</div>
                  <h3>{item.title}</h3><p>{item.text}</p>
                </div>
                {index < workflow.length - 1 && <ArrowRight className="ecom-workflow-arrow" size={20} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="ecom-faq ecom-section">
        <div className="ecom-container ecom-faq-layout">
          <div className="ecom-faq-intro">
            <div className="ecom-section-label">FREQUENTLY ASKED QUESTIONS</div>
            <h2>Got Questions? <span>We Have Answers.</span></h2>
            <p>Find answers to common questions about eBizz eCommerce Solutions.</p>
          </div>
          <div className="ecom-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <article className={`ecom-faq-item ${isOpen ? "is-open" : ""}`} key={faq.question}>
                  <button
                    type="button"
                    className="ecom-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span>{faq.question}</span><ChevronDown size={19} />
                  </button>
                  {isOpen && <div className="ecom-faq-answer">{faq.answer}</div>}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ecom-final-cta">
        <div className="ecom-container">
          <div className="ecom-final-cta-box">
            <div className="ecom-final-cta-copy">
              <div className="ecom-section-label">LET'S GET STARTED</div>
              <h2>Ready to Launch Your <span>Online Store?</span></h2>
            </div>
            <div className="ecom-final-cta-action">
              <p>Expand your business digitally with an eCommerce website integrated with your business operations.</p>
              <Link to="/contact" className="ecom-button ecom-button-gold">
                Build Your eCommerce Store <ArrowRight size={17} />
              </Link>
            </div>
            <div className="ecom-cta-decoration" aria-hidden="true"><ShoppingCart /></div>
          </div>
        </div>
      </section>
    </main>
  );
}

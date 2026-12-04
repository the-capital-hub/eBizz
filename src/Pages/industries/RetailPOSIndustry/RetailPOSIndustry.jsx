import React from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChefHat,
  ClipboardList,
  Layers3,
  Monitor,
  Package,
  ReceiptText,
  ShoppingCart,
  Store,
  Utensils,
  Users,
  Warehouse,
} from "lucide-react";
import "./RetailPOSIndustry.css";

const featureCards = [
  {
    icon: ReceiptText,
    title: "POS Billing & GST Invoices",
    description: "Fast, easy and GST compliant billing.",
  },
  {
    icon: Package,
    title: "Inventory & Stock Management",
    description: "Track stock, monitor low stock and manage updates.",
  },
  {
    icon: ChefHat,
    title: "Restaurant POS, KOT & QR Ordering",
    description: "Manage orders, kitchen operations and QR ordering.",
  },
  {
    icon: Utensils,
    title: "Table Management & Self Ordering",
    description: "Manage tables and offer a self ordering kiosk.",
  },
  {
    icon: BarChart3,
    title: "Sales Reports & Analytics",
    description: "Review daily sales and product wise reports.",
  },
  {
    icon: Store,
    title: "Multi Store Management",
    description: "Manage multiple branches through one system.",
  },
];

const benefits = [
  "Faster billing and a smoother customer experience",
  "Real time inventory and stock visibility",
  "Integrated restaurant operations with KOT",
  "Multi store control with centralised reports",
  "Sales and product reports for better decisions",
];

function PosDashboard() {
  const products = [
    ["👕", "T Shirt", "₹799"],
    ["👖", "Jeans", "₹1,499"],
    ["👟", "Sneakers", "₹2,499"],
    ["🧢", "Cap", "₹799"],
  ];

  return (
    <div className="rpos-device" aria-label="Illustrative eBizz POS dashboard">
      <div className="rpos-screen">
        <div className="rpos-screen-sidebar">
          <div className="rpos-screen-brand"><span>e</span>Bizz <small>POS</small></div>
          {[
            [BarChart3, "Dashboard"],
            [ReceiptText, "Billing"],
            [ClipboardList, "Orders"],
            [Package, "Inventory"],
            [Users, "Customers"],
            [BarChart3, "Reports"],
            [Layers3, "Settings"],
          ].map(([Icon, label], i) => (
            <div className={i === 0 ? "selected" : ""} key={label}><Icon size={13} />{label}</div>
          ))}
        </div>
        <div className="rpos-screen-content">
          <div className="rpos-screen-top"><b>Retail POS</b><span>⌕　♙　⚙</span></div>
          <div className="rpos-screen-stats">
            <div><small>Today Sales</small><b>₹1,24,560</b><em>↑ 12.4%</em></div>
            <div><small>Total Orders</small><b>268</b><em>↑ 8.7%</em></div>
            <div><small>Avg. Order Value</small><b>₹465</b><em>↑ 5.2%</em></div>
          </div>
          <div className="rpos-screen-lower">
            <div className="rpos-screen-chart">
              <b>Sales Overview</b>
              <div className="rpos-screen-bars">
                {[34, 56, 42, 72, 51, 88, 64, 96].map((v, i) => <i key={i} style={{ height: `${v}%` }} />)}
              </div>
            </div>
            <div className="rpos-screen-categories">
              <b>Top Categories</b>
              <div className="rpos-donut" />
              <small>Grocery　32%</small>
              <small>Fashion　24%</small>
              <small>Apparel　18%</small>
            </div>
          </div>
          <div className="rpos-screen-products">
            {products.map(([emoji, name, price]) => (
              <div key={name}><span>{emoji}</span><small>{name}</small><b>{price}</b></div>
            ))}
          </div>
        </div>
      </div>
      <div className="rpos-device-stand" />
      <div className="rpos-device-base" />
    </div>
  );
}

function SalesDashboard() {
  return (
    <div className="rpos-sales-device" aria-label="Illustrative POS sales analytics dashboard">
      <div className="rpos-sales-screen">
        <div className="rpos-sales-top"><b><span>e</span>Bizz POS</b><small>Sales Analytics　⌕　♙</small></div>
        <div className="rpos-sales-metrics">
          <div><small>Total Sales</small><strong>₹4,82,000</strong><em>↑ 12.4%</em></div>
          <div><small>Total Orders</small><strong>1,248</strong><em>↑ 8.7%</em></div>
          <div><small>Avg. Order Value</small><strong>₹386</strong><em>↑ 5.2%</em></div>
        </div>
        <div className="rpos-sales-charts">
          <div><b>Sales Trend</b><div className="rpos-sales-bars">{[32, 48, 40, 70, 56, 85, 62, 96, 72].map((n, i) => <i key={i} style={{ height: `${n}%` }} />)}</div></div>
          <div><b>Top Categories</b><div className="rpos-sales-donut" /><small>Food　40%</small><small>Beverage　26%</small><small>Others　34%</small></div>
        </div>
      </div>
      <div className="rpos-sales-base" />
    </div>
  );
}

export default function RetailPOSIndustry() {
  return (
    <main className="rpos-page">
      <section className="rpos-hero">
        <div className="rpos-hero-photo" />
        <div className="rpos-hero-overlay" />
        <div className="rpos-container rpos-hero-inner">
          <div className="rpos-eyebrow"><span /> INDUSTRY SOLUTION</div>
          <h1>Retail &<br /><em>POS Solution</em></h1>
          <p className="rpos-hero-description">
            A complete POS and retail management solution for stores, restaurants, cafes and multi outlet businesses to run operations smoothly, boost sales and deliver a great customer experience.
          </p>
          <div className="rpos-hero-actions">
            <a className="rpos-button rpos-button-gold" href="/contact">Book a Free Demo <ArrowRight size={17} /></a>
            <a className="rpos-button rpos-button-outline" href="#rpos-features">Explore Features</a>
          </div>
          <div className="rpos-quick-points">
            <div><Monitor /><span>Fast<br />POS Billing</span></div>
            <div><Layers3 /><span>Inventory<br />Control</span></div>
            <div><Utensils /><span>Restaurant<br />POS & KOT</span></div>
            <div><Store /><span>Multi Store<br />Management</span></div>
          </div>
        </div>
        <div className="rpos-dashboard-wrap"><PosDashboard /></div>
        <div className="rpos-hero-bottom" />
      </section>

      <section className="rpos-overview rpos-section">
        <div className="rpos-container">
          <div className="rpos-overview-row">
            <div className="rpos-store-photo">
              <img src="/images/industries/retail-store.webp" alt="Modern retail store interior" />
            </div>
            <div className="rpos-overview-copy">
              <div className="rpos-eyebrow rpos-eyebrow-dark"><span /> OVERVIEW</div>
              <h2>Power Your Retail Business with <em>Smart POS</em></h2>
              <p>eBizz Retail & POS is designed for modern retail stores, restaurants, cafes and multi outlet businesses to manage billing, inventory, customers, operations and sales with ease.</p>
            </div>
          </div>
          <div className="rpos-feature-grid" id="rpos-features">
            {featureCards.map(({ icon: Icon, title, description }) => (
              <article className="rpos-feature-card" key={title}>
                <div className="rpos-feature-icon"><Icon size={29} strokeWidth={2.1} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rpos-benefits rpos-section">
        <div className="rpos-container rpos-benefits-row">
          <div className="rpos-benefits-copy">
            <div className="rpos-eyebrow"><span /> KEY BENEFITS</div>
            <h2>Key Benefits for <em>Retail & Restaurant Businesses</em></h2>
            <ul>{benefits.map(item => <li key={item}><span><Check size={15} /></span>{item}</li>)}</ul>
          </div>
          <div className="rpos-benefits-photo">
            <img src="/images/industries/retail-customer.webp" alt="Retail staff assisting a customer at a POS counter" />
            <div className="rpos-benefits-dashboard"><SalesDashboard /></div>
          </div>
        </div>
      </section>

      <section className="rpos-cta-section">
        <div className="rpos-container">
          <div className="rpos-cta-card">
            <div className="rpos-cta-photo"><img src="/images/industries/retail-shopping.webp" alt="Shopping bags and retail store counter" /></div>
            <div className="rpos-cta-divider" />
            <div className="rpos-cta-content">
              <h2>Ready to Digitize Your Retail or Restaurant Business?</h2>
              <p>See how eBizz Retail & POS can simplify your billing, operations and business growth.</p>
            </div>
            <div className="rpos-cta-actions">
              <a className="rpos-button rpos-button-gold" href="/contact">Book a Free Demo <ArrowRight size={17} /></a>
              <a className="rpos-video-link" href="/products/retail-pos"><span>▶</span> Explore POS Software</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

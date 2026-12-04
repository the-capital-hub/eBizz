import React from "react";
import {
  ArrowRight, BarChart3, Boxes, Building2, CalendarDays, Check,
  CheckCircle2, Coins, Package, PlayCircle, ShoppingCart, Truck, Warehouse
} from "lucide-react";
import { Link } from "react-router-dom";
import "./GeneralTradingIndustry.css";

const capabilities = [
  { icon: ShoppingCart, title: "Purchasing & Supplier Management", text: "Create purchase orders, manage supplier details and track purchase bills." },
  { icon: BarChart3, title: "Sales & Order Management", text: "Manage sales, invoices, customer orders and track collections." },
  { icon: Package, title: "Inventory & Stock Control", text: "Track stock, item wise inventory and multi warehouse management." },
  { icon: Coins, title: "GST & Accounting", text: "Manage GST billing, returns, tax calculations and financial accounting." },
];

const benefits = [
  "Centralized business operations",
  "Multi branch and multi location support",
  "Stock and sales visibility",
  "Sales quotations and customer invoicing",
  "GST and financial reporting",
];

function DashboardMockup() {
  const stats = [
    ["Total Sales", "₹ 24,56,000", "+ 12.5%"],
    ["Total Purchase", "₹ 18,72,000", "+ 8.4%"],
    ["Stock Value", "₹ 45,30,000", "Inventory"],
    ["Receivables", "₹ 12,80,000", "Accounts"],
  ];
  return (
    <div className="gti-dashboard" aria-label="Illustrative General Trading ERP dashboard">
      <div className="gti-dash-top">
        <div className="gti-dash-logo"><b>e</b><span>eBizz</span></div>
        <strong>General Trading ERP</strong>
        <div className="gti-dash-tools"><i /><i /><i /></div>
      </div>
      <div className="gti-dash-main">
        <aside className="gti-dash-nav">
          {["Dashboard", "Purchase", "Sales", "Inventory", "Accounting", "Reports", "Settings"].map((item, i) =>
            <span className={i === 0 ? "selected" : ""} key={item}><i />{item}</span>
          )}
        </aside>
        <div className="gti-dash-workspace">
          <div className="gti-dash-stats">
            {stats.map(([label, value, note]) => <div className="gti-stat" key={label}><small>{label}</small><b>{value}</b><em>{note}</em></div>)}
          </div>
          <div className="gti-dash-panels">
            <div className="gti-sales-panel">
              <b>Sales Overview</b>
              <div className="gti-bars">{[35, 52, 42, 67, 55, 83, 62, 96, 72].map((v, i) => <i key={i} style={{ height: `${v}%` }} />)}</div>
              <div className="gti-chart-foot"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div>
            </div>
            <div className="gti-stock-panel">
              <b>Stock by Category</b>
              <div className="gti-donut"><span /></div>
              <div className="gti-legend"><span>Electronics <b>32%</b></span><span>Hardware <b>24%</b></span><span>Consumables <b>18%</b></span><span>Others <b>26%</b></span></div>
            </div>
          </div>
          <div className="gti-dash-table"><b>Recent Transactions</b><div><span>Item</span><span>Type</span><span>Date</span><span>Status</span></div><div><i /><i /><i /><i /></div><div><i /><i /><i /><i /></div></div>
        </div>
      </div>
    </div>
  );
}

export default function GeneralTradingIndustry() {
  return (
    <main className="gti-page">
      <section className="gti-hero">
        <div className="gti-hero-photo" />
        <div className="gti-hero-shade" />
        <div className="gti-gold-sweep" />
        <div className="gti-container gti-hero-content">
          <div className="gti-hero-copy">
            <span className="gti-kicker"><i /> INDUSTRY SOLUTION</span>
            <h1>General Trading &amp;<br /><em>Distribution</em></h1>
            <p>A complete ERP solution to manage purchasing, sales, inventory, accounting and multi branch distribution from a single platform.</p>
            <div className="gti-actions">
              <Link to="/contact" className="gti-button gti-button-gold">Book a Free Demo <ArrowRight size={18} /></Link>
              <a href="#gti-capabilities" className="gti-button gti-button-light">Explore Features</a>
            </div>
            <div className="gti-proof-points">
              <div><Boxes /><span>Multi Branch<br />Operations</span></div>
              <div><Package /><span>Real Time<br />Inventory</span></div>
              <div><BarChart3 /><span>GST Ready<br />Accounting</span></div>
              <div><Building2 /><span>Business<br />Control</span></div>
            </div>
          </div>
          <div className="gti-hero-product"><DashboardMockup /></div>
        </div>
      </section>

      <section className="gti-overview gti-container">
        <div className="gti-overview-image">
          <img src="/images/industries/trading-warehouse.webp" alt="Warehouse with organised shelves and trading inventory" />
          <span className="gti-image-corner" />
        </div>
        <div className="gti-overview-text">
          <span className="gti-section-kicker"><i /> OVERVIEW</span>
          <h2>Streamline Your<br /><em>Trading &amp; Distribution</em> Business</h2>
          <p>eBizz General Trading ERP is designed for trading, wholesale and distribution businesses to manage the entire business cycle with greater accuracy, control and efficiency.</p>
        </div>
      </section>

      <section className="gti-capabilities" id="gti-capabilities">
        <div className="gti-container">
          <div className="gti-cap-heading">
            <div><span className="gti-section-kicker"><i /> CORE CAPABILITIES</span><h2>Core Capabilities</h2></div>
            <p>All the essential tools you need to run your trading and distribution business smoothly.</p>
          </div>
          <div className="gti-cap-grid">
            {capabilities.map(({ icon: Icon, title, text }) => <article className="gti-cap-card" key={title}>
              <div className="gti-cap-icon"><Icon /></div><h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="gti-benefits">
        <div className="gti-container gti-benefits-inner">
          <div className="gti-benefit-copy">
            <span className="gti-kicker"><i /> WHY eBIZZ ERP</span>
            <h2>Key Benefits for<br /><em>Trading Businesses</em></h2>
            <ul>{benefits.map(item => <li key={item}><CheckCircle2 />{item}</li>)}</ul>
          </div>
          <div className="gti-benefit-photo">
            <img src="/images/industries/trading-distribution-fleet.webp" alt="Distribution warehouse and delivery vehicles" />
            <span className="gti-photo-frame" />
          </div>
        </div>
      </section>

      <section className="gti-cta-wrap gti-container">
        <div className="gti-final-cta">
          <div className="gti-cta-image"><img src="/images/industries/trading-boxes.webp" alt="Organised cartons ready for distribution" /></div>
          <div className="gti-cta-message"><h2>Ready to digitize your<br />trading operations?</h2><p>See how eBizz General Trading ERP can bring more control, visibility and growth to your business.</p></div>
          <div className="gti-cta-actions"><Link to="/contact" className="gti-button gti-button-gold"><CalendarDays size={17} /> Book a Free Demo <ArrowRight size={17} /></Link><a href="#gti-capabilities" className="gti-watch"><PlayCircle size={19} /> Explore Product Features</a></div>
        </div>
      </section>
    </main>
  );
}

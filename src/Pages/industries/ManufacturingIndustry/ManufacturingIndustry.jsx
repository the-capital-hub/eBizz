import React, { useEffect, useRef } from "react";
import {
  ArrowRight, Boxes, Factory, Package, ShoppingCart, Coins,
  BarChart3, CheckCircle2, CalendarDays, PlayCircle, Layers3,
} from "lucide-react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ManufacturingIndustry.css";

gsap.registerPlugin(ScrollTrigger);

const capabilityCards = [
  { icon: Layers3, title: "Bill of Materials", description: "Create and manage multi level Bills of Materials for your products.", details: ["BOM management", "Manufacturing work orders"] },
  { icon: Package, title: "Raw Material Management", description: "Monitor raw material consumption and keep material records organised.", details: ["Raw material consumption", "Inventory tracking"] },
  { icon: Factory, title: "Production Planning", description: "Plan production activities and manage manufacturing work orders.", details: ["Production planning", "Production reports"] },
  { icon: Boxes, title: "Finished Goods & Inventory", description: "Manage finished goods, inventory records and warehouse operations.", details: ["Finished goods management", "Warehouse management"] },
  { icon: ShoppingCart, title: "Purchase & Sales", description: "Manage purchase activities and sales orders within your operations.", details: ["Purchase management", "Sales order management"] },
  { icon: Coins, title: "GST & Accounting", description: "Manage GST accounting and related e-Invoicing and e-Way Bill needs.", details: ["GST accounting", "e-Invoicing and e-Way Bill"] },
];

const benefits = [
  "Improve production visibility.",
  "Monitor raw material consumption.",
  "Reduce manual recordkeeping.",
  "Manage production and inventory together.",
  "Track manufacturing operations.",
  "Improve coordination between departments.",
];

function ManufacturingDashboard() {
  const stats = [["Production", "12,480 Units", "+ 8.2%"], ["Order Progress", "76%", "In progress"], ["OEE", "89%", "Overview"]];
  const menu = ["Dashboard", "Production", "BOM", "Inventory", "Purchase", "Sales", "Accounting", "Reports"];
  return (
    <div className="mi-dashboard" aria-label="Illustrative manufacturing ERP dashboard preview">
      <div className="mi-dash-top">
        <div className="mi-dash-brand"><span>e</span><b>eBizz ERP <small>Manufacturing</small></b></div>
        <div className="mi-dash-actions"><i /><i /><i /></div>
      </div>
      <div className="mi-dash-layout">
        <aside className="mi-dash-sidebar">{menu.map((item, index) => <div key={item} className={index === 0 ? "active" : ""}><i />{item}</div>)}</aside>
        <div className="mi-dash-content">
          <div className="mi-dash-heading"><div><span>WORKSPACE</span><b>Manufacturing overview</b></div><small>Today</small></div>
          <div className="mi-dash-stats">{stats.map(([label, value, note]) => <div className="mi-stat" key={label}><small>{label}</small><b>{value}</b><em>{note}</em></div>)}</div>
          <div className="mi-dash-panels">
            <div className="mi-production-panel"><b>Production overview</b><div className="mi-production-bars">{[34,48,40,65,55,78,62,92].map((height,index)=><i key={index} style={{height:`${height}%`}} />)}</div><div className="mi-chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div></div>
            <div className="mi-status-panel"><b>Production status</b><div className="mi-status-donut"><span /></div><div className="mi-status-legend"><span><i />Completed</span><span><i />In progress</span><span><i />Planned</span></div></div>
          </div>
          <div className="mi-dash-table"><b>Manufacturing work orders</b><div><span>Work order</span><span>Product</span><span>Quantity</span><span>Status</span></div>{[1,2].map(n=><div key={n}><i /><i /><i /><i /></div>)}</div>
        </div>
      </div>
    </div>
  );
}

export default function ManufacturingIndustry() {
  const pageRef = useRef(null);
  useEffect(() => {
    const root = pageRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".mi-hero-copy > *", { y: 24, opacity: 0, duration: 0.75, stagger: 0.1, ease: "power3.out" });
      gsap.from(".mi-hero-dashboard", { x: 45, opacity: 0, duration: 1, delay: 0.2, ease: "power3.out" });
      gsap.utils.toArray(".mi-reveal").forEach((el) => gsap.from(el, {
        y: 34, opacity: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%", once: true }
      }));
      gsap.from(".mi-capability-card", {
        y: 28, opacity: 0, duration: 0.65, stagger: 0.09, ease: "power3.out",
        scrollTrigger: { trigger: ".mi-capability-grid", start: "top 85%", once: true }
      });
      gsap.from(".mi-benefits-copy li", {
        x: -18, opacity: 0, duration: 0.5, stagger: 0.08, ease: "power2.out",
        scrollTrigger: { trigger: ".mi-benefits-copy ul", start: "top 85%", once: true }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <main className="mi-page" ref={pageRef}>
      <section className="mi-hero">
        <div className="mi-hero-image" /><div className="mi-hero-overlay" />
        <div className="mi-container mi-hero-inner">
          <div className="mi-hero-copy">
            <span className="mi-kicker">INDUSTRY SOLUTION</span>
            <h1>Manufacturing<br /><em>ERP Solution</em></h1>
            <p>Plan, produce, track and manage your entire manufacturing operations with a single integrated ERP platform.</p>
            <div className="mi-hero-actions">
              <Link to="/contact" className="mi-button mi-button-gold">Book a Free Demo <ArrowRight size={18} /></Link>
              <a href="#manufacturing-capabilities" className="mi-button mi-button-outline">Explore Features</a>
            </div>
            <div className="mi-hero-highlights">
              <div><Factory /><span>Production<br />Planning</span></div><div><Layers3 /><span>BOM<br />Management</span></div>
              <div><Package /><span>Inventory<br />Control</span></div><div><BarChart3 /><span>Production<br />Reports</span></div>
            </div>
          </div>
          <div className="mi-hero-dashboard"><ManufacturingDashboard /></div>
        </div>
      </section>

      <section className="mi-overview mi-container mi-reveal">
        <div className="mi-overview-image"><img src="/images/industries/manufacturing-process.webp" alt="CNC machine precisely machining a metal component" loading="lazy" /><span className="mi-image-accent" /></div>
        <div className="mi-overview-copy"><span className="mi-section-kicker">OVERVIEW</span><h2>End to End Manufacturing <em>Management</em></h2><p>Manage production processes, raw materials, inventory, purchases, and finished goods through an integrated manufacturing ERP solution.</p></div>
      </section>

      <section className="mi-capabilities" id="manufacturing-capabilities">
        <div className="mi-container">
          <div className="mi-section-heading mi-reveal"><span className="mi-section-kicker">CORE CAPABILITIES</span><h2>Everything Your Factory Needs<br /><em>In One Connected System</em></h2></div>
          <div className="mi-capability-grid">
            {capabilityCards.map(({icon:Icon,title,description,details})=><article className="mi-capability-card" key={title}>
              <div className="mi-capability-icon"><Icon /></div><h3>{title}</h3><p>{description}</p>
              <ul>{details.map(detail=><li key={detail}><CheckCircle2 />{detail}</li>)}</ul>
            </article>)}
          </div>
        </div>
      </section>

      <section className="mi-benefits">
        <div className="mi-container mi-benefits-inner">
          <div className="mi-benefits-copy mi-reveal"><span className="mi-kicker">WHY eBIZZ ERP</span><h2>Key Benefits for<br /><em>Manufacturers</em></h2><ul>{benefits.map(benefit=><li key={benefit}><CheckCircle2 />{benefit}</li>)}</ul></div>
          <div className="mi-benefits-image mi-reveal"><img src="/images/industries/manufacturing-factory-line.webp" alt="Modern factory production line with precision equipment" loading="lazy" /><span className="mi-image-frame" /></div>
        </div>
      </section>

      <section className="mi-cta-wrap mi-container">
        <div className="mi-final-cta mi-reveal">
          <div className="mi-cta-image"><img src="/images/industries/manufacturing-gears.webp" alt="Precision engineered industrial steel gears" loading="lazy" /></div>
          <div className="mi-cta-copy"><h2>Transform Your<br />Manufacturing Operations</h2><p>See how eBizz Manufacturing ERP can streamline your production, inventory and business operations.</p></div>
          <div className="mi-cta-actions"><Link to="/contact" className="mi-button mi-button-gold"><CalendarDays size={17} />Book a Free Demo<ArrowRight size={17} /></Link><a href="#manufacturing-capabilities" className="mi-watch-link"><PlayCircle size={19} />Explore Product Features</a></div>
        </div>
      </section>
    </main>
  );
}

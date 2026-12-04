import React from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ClipboardList,
  Coins,
  FileText,
  FolderKanban,
  Package,
  ShoppingCart,
  Users,
  UserRoundCheck,
  Wrench,
} from "lucide-react";
import "./ServicesProjectsIndustry.css";

const features = [
  {
    icon: FolderKanban,
    title: "Project Management",
    description: "Organise project activities and monitor progress from one place.",
  },
  {
    icon: FileText,
    title: "Quotations & Sales Management",
    description: "Manage project wise quotations and sales activities.",
  },
  {
    icon: Package,
    title: "Purchase & Inventory",
    description: "Coordinate purchases, stock and warehouse requirements.",
  },
  {
    icon: ClipboardList,
    title: "Task & Activity Tracking",
    description: "Track tasks and activities across your project operations.",
  },
  {
    icon: UserRoundCheck,
    title: "Customer & Vendor Management",
    description: "Keep customer and vendor information organised.",
  },
  {
    icon: Coins,
    title: "Project Cost Monitoring",
    description: "Monitor project costs and review business reports.",
  },
];

const benefits = [
  "Better project visibility",
  "Organised business operations",
  "Improved task coordination",
  "Centralised information",
  "Better resource management",
];

function ProjectDashboard() {
  const menu = [
    [FolderKanban, "Projects"],
    [ClipboardList, "Tasks"],
    [Users, "Resources"],
    [FileText, "Sales"],
    [ShoppingCart, "Purchase"],
    [Package, "Inventory"],
    [BarChart3, "Reports"],
  ];

  return (
    <div className="sp-dashboard" aria-label="Illustrative project management dashboard">
      <div className="sp-dashboard-sidebar">
        <div className="sp-dashboard-brand"><span>e</span>Bizz <small>ERP</small></div>
        {menu.map(([Icon, label], index) => (
          <div className={index === 0 ? "is-active" : ""} key={label}>
            <Icon size={14} /> {label}
          </div>
        ))}
      </div>
      <div className="sp-dashboard-main">
        <div className="sp-dashboard-top">
          <div><small>PROJECT WORKSPACE</small><b>Project Overview</b></div>
          <span>Today　⌕　♙</span>
        </div>
        <div className="sp-metric-grid">
          <div><CalendarIcon /><small>Active Projects</small><b>24</b></div>
          <div><Check size={16} /><small>Completed</small><b>18</b></div>
          <div><ClipboardList size={16} /><small>In Progress</small><b>6</b></div>
          <div><BarChart3 size={16} /><small>Project Status</small><b>Overview</b></div>
        </div>
        <div className="sp-dashboard-panels">
          <div className="sp-progress-panel">
            <b>Project Milestones</b>
            {[
              ["Office Setup Project", 82],
              ["IT Infrastructure", 64],
              ["AMC Service Project", 42],
            ].map(([name, value]) => (
              <div className="sp-progress-item" key={name}>
                <div><span>{name}</span><b>{value}%</b></div>
                <i><span style={{ width: `${value}%` }} /></i>
              </div>
            ))}
          </div>
          <div className="sp-status-panel">
            <b>Project Status</b>
            <div className="sp-status-donut" />
            <small><i className="done" /> Completed</small>
            <small><i className="progress" /> In Progress</small>
            <small><i className="hold" /> On Hold</small>
          </div>
        </div>
        <div className="sp-dashboard-foot"><span><Check size={12} /> Workspace preview</span><span>Illustrative interface</span></div>
      </div>
    </div>
  );
}

function CalendarIcon() {
  return <FolderKanban size={16} />;
}

function AnalyticsDashboard() {
  return (
    <div className="sp-analytics-device" aria-label="Illustrative project analytics dashboard">
      <div className="sp-analytics-screen">
        <div className="sp-analytics-top"><b><span>e</span>Bizz ERP</b><small>Project Analytics　⌕　♙</small></div>
        <div className="sp-analytics-metrics">
          <div><small>Project Overview</small><strong>Active</strong><em>Project tracking</em></div>
          <div><small>Project Tasks</small><strong>In Progress</strong><em>Task monitoring</em></div>
          <div><small>Business Reports</small><strong>Available</strong><em>Project reporting</em></div>
        </div>
        <div className="sp-analytics-charts">
          <div className="sp-analytics-chart">
            <b>Project Activity</b>
            <div className="sp-analytics-bars">
              {[35, 55, 44, 72, 52, 88, 65, 95, 74].map((height, index) => (
                <i key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="sp-chart-days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div>
          </div>
          <div className="sp-analytics-breakdown">
            <b>Project Categories</b>
            <div className="sp-analytics-donut" />
            <small>Projects</small>
            <small>Services</small>
            <small>Other Activities</small>
          </div>
        </div>
      </div>
      <div className="sp-analytics-base" />
    </div>
  );
}

export default function ServicesProjectsIndustry() {
  return (
    <main className="sp-page">
      <section className="sp-hero">
        <div className="sp-hero-image" />
        <div className="sp-hero-overlay" />
        <div className="sp-container sp-hero-content">
          <div className="sp-eyebrow"><span /> INDUSTRY SOLUTION</div>
          <h1>Services & Projects<br /><em>Solution</em></h1>
          <p className="sp-hero-description">
            Manage projects, service operations, resources, costs and business activities through an integrated ERP platform.
          </p>
          <div className="sp-hero-actions">
            <a className="sp-button sp-button-gold" href="/contact">Book a Free Demo <ArrowRight size={17} /></a>
            <a className="sp-button sp-button-outline" href="#sp-features">Explore Features</a>
          </div>
          <div className="sp-hero-points">
            <div><FolderKanban /><span>Project<br />Management</span></div>
            <div><Users /><span>Customer &<br />Vendor Management</span></div>
            <div><Package /><span>Inventory<br />Management</span></div>
            <div><Coins /><span>Project Cost<br />Monitoring</span></div>
          </div>
        </div>
        <div className="sp-dashboard-wrap"><ProjectDashboard /></div>
        <div className="sp-hero-curve" />
      </section>

      <section className="sp-overview sp-section">
        <div className="sp-container">
          <div className="sp-overview-row">
            <div className="sp-overview-image">
              <img src="/images/industries/services-projects-team.webp" alt="Project professionals reviewing work at a construction site" />
            </div>
            <div className="sp-overview-copy">
              <div className="sp-eyebrow sp-eyebrow-dark"><span /> OVERVIEW</div>
              <h2>End to End Management for <em>Services & Project</em> Businesses</h2>
              <p>eBizz Project Services ERP helps businesses manage project related activities, quotations, purchases, inventory and service operations through an integrated business management system.</p>
            </div>
          </div>
          <div className="sp-feature-grid" id="sp-features">
            {features.map(({ icon: Icon, title, description }) => (
              <article className="sp-feature-card" key={title}>
                <div className="sp-feature-icon"><Icon size={29} strokeWidth={2.1} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sp-benefits sp-section">
        <div className="sp-container sp-benefits-row">
          <div className="sp-benefits-copy">
            <div className="sp-eyebrow"><span /> KEY BENEFITS</div>
            <h2>Why Choose eBizz for <em>Services & Projects</em></h2>
            <p>Bring project related activities and business operations together through a centralised management system.</p>
            <ul>
              {benefits.map(item => <li key={item}><span><Check size={15} /></span>{item}</li>)}
            </ul>
          </div>
          <div className="sp-benefits-visual">
            <img src="/images/industries/services-projects-workspace.webp" alt="Professional project planning workspace" />
            <div className="sp-analytics-wrap"><AnalyticsDashboard /></div>
          </div>
        </div>
      </section>

      <section className="sp-cta-section">
        <div className="sp-container">
          <div className="sp-cta-card">
            <div className="sp-cta-image"><img src="/images/industries/services-projects-planning.webp" alt="Project planning documents and hard hat" /></div>
            <div className="sp-cta-divider" />
            <div className="sp-cta-copy">
              <h2>Ready to Streamline Your Projects & Service Operations?</h2>
              <p>Book a free demo and see how eBizz can help you manage projects, services, quotations and inventory.</p>
            </div>
            <div className="sp-cta-actions">
              <a className="sp-button sp-button-gold" href="/contact">Book a Free Demo <ArrowRight size={17} /></a>
              <a className="sp-video-link" href="/products/project-services-erp"><span>▶</span> Explore Project ERP</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

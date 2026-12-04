import React, { useMemo, useState } from "react";
import {
  ArrowRight, BarChart3, Boxes, Building2, ChevronLeft, ChevronRight,
  Handshake, Layers3, Play, RefreshCw, TrendingUp
} from "lucide-react";
import "./ClientSuccessStories.css";

const stories = [
  {
    id: 1,
    category: "Trading",
    title: "A Multi Branch Trading Business Grew with eBizz ERP",
    description: "Centralized operations, real time stock visibility and faster reporting across all branches.",
    image: "/images/success-stories/trading-story.webp",
    alt: "Organised trading warehouse with inventory shelves"
  },
  {
    id: 2,
    category: "Retail",
    title: "Retail Chain Improved Billing & Inventory with eBizz POS",
    description: "Faster billing, accurate stock management and a smoother customer experience.",
    image: "/images/success-stories/retail-story.webp",
    alt: "Retail checkout counter with point of sale system"
  },
  {
    id: 3,
    category: "Restaurant",
    title: "Restaurant Business Simplified Operations with eBizz",
    description: "From order management to inventory and reports, manage operations from one platform.",
    image: "/images/success-stories/restaurant-story.webp",
    alt: "Restaurant dining space"
  },
  {
    id: 4,
    category: "Manufacturing",
    title: "Manufacturing Operations Managed Through Integrated ERP",
    description: "Connect production, inventory, purchasing and business information through an integrated workflow.",
    image: "/images/success-stories/manufacturing-story.webp",
    alt: "Manufacturing production floor"
  },
  {
    id: 5,
    category: "Services",
    title: "Service Teams Organised Projects and Daily Activities",
    description: "Bring project activities, quotations, purchases and customer information together.",
    image: "/images/success-stories/services-story.webp",
    alt: "Business team reviewing project information"
  }
];

const filters = ["All", "Trading", "Manufacturing", "Retail", "Restaurant", "Services"];

export default function ClientSuccessStories() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const filteredStories = useMemo(
    () => activeFilter === "All" ? stories : stories.filter(story => story.category === activeFilter),
    [activeFilter]
  );

  const moveTestimonials = direction => {
    setTestimonialIndex(current => (current + direction + 3) % 3);
  };

  return (
    <main className="eb-success">
      <section className="eb-success-hero">
        <div className="eb-success-hero-orbit" />
        <div className="eb-success-container eb-success-hero-inner">
          <div className="eb-success-hero-copy">
            <span className="eb-success-eyebrow"><i /> CLIENT SUCCESS STORIES</span>
            <h1>Real Businesses.<br /><em>Real Results.</em></h1>
            <p>See how businesses across industries are growing, streamlining operations and achieving more with eBizz Software.</p>
            <a className="eb-success-primary" href="#success-stories"><span className="eb-success-play"><Play size={13} fill="currentColor" /></span> Explore Customer Stories</a>
          </div>
          <div className="eb-success-hero-image">
            <img src="/images/success-stories/success-hero.webp" alt="Business professionals reviewing software on a laptop" />
          </div>
        </div>
        <div className="eb-success-gold-sweep" />
      </section>

      <section className="eb-success-impact eb-success-container" aria-label="Business impact">
        <div className="eb-success-impact-item">
          <span><Handshake size={38} /></span><div><strong>Business Partnerships</strong><small>Built around business needs</small></div>
        </div>
        <div className="eb-success-impact-item">
          <span><BarChart3 size={38} /></span><div><strong>Industry Solutions</strong><small>For different business sectors</small></div>
        </div>
        <div className="eb-success-impact-item">
          <span><Layers3 size={38} /></span><div><strong>Integrated Software</strong><small>Connected business workflows</small></div>
        </div>
        <div className="eb-success-impact-item">
          <span><RefreshCw size={38} /></span><div><strong>Ongoing Support</strong><small>Assistance when you need it</small></div>
        </div>
      </section>

      <section className="eb-success-featured eb-success-container">
        <div className="eb-success-section-title"><span /> <h2>Featured Success Story</h2></div>
        <article className="eb-success-feature-card">
          <div className="eb-success-feature-image">
            <img src="/images/success-stories/featured-manufacturing.webp" alt="Manufacturing warehouse and inventory operations" />
            <span className="eb-success-image-tag">Manufacturing</span>
          </div>
          <div className="eb-success-feature-copy">
            <span className="eb-success-overline">BUSINESS SPOTLIGHT</span>
            <h3>How a Manufacturing Company Streamlined Operations with <em>eBizz ERP</em></h3>
            <p>Explore how an integrated ERP approach can bring production, inventory and business operations into a more connected workflow.</p>
            <div className="eb-success-feature-points">
              <div><TrendingUp size={25} /><span><strong>Connected</strong><small>Business workflows</small></span></div>
              <div><Boxes size={25} /><span><strong>Centralised</strong><small>Inventory information</small></span></div>
              <div><RefreshCw size={25} /><span><strong>Clearer</strong><small>Operational visibility</small></span></div>
            </div>
            <a href="/contact" className="eb-success-read-link">Discuss Your Requirements <ArrowRight size={17} /></a>
          </div>
        </article>
      </section>

      <section className="eb-success-stories eb-success-container" id="success-stories">
        <div className="eb-success-stories-heading">
          <div className="eb-success-section-title"><span /><h2>Explore Business Solutions</h2></div>
          <p>Discover how eBizz software solutions align with different industry requirements.</p>
        </div>
        <div className="eb-success-filters" role="group" aria-label="Filter stories by industry">
          {filters.map(filter => <button type="button" key={filter} className={activeFilter === filter ? "active" : ""} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
        </div>
        <div className="eb-success-card-grid">
          {filteredStories.map(story => <article className="eb-success-story-card" key={story.id}>
            <div className="eb-success-story-image">
              <img src={story.image} alt={story.alt} loading="lazy" />
              <span>{story.category}</span>
            </div>
            <div className="eb-success-story-body">
              <h3>{story.title}</h3>
              <p>{story.description}</p>
              <a href="/contact">Discuss Your Business <ArrowRight size={15} /></a>
            </div>
          </article>)}
        </div>
      </section>

      <section className="eb-success-testimonials eb-success-container">
        <div className="eb-success-testimonial-heading">
          <div className="eb-success-section-title"><span /><h2>What Our Clients Say</h2></div>
          <div className="eb-success-slider-controls">
            <button type="button" onClick={() => moveTestimonials(-1)} aria-label="Previous testimonial"><ChevronLeft size={19} /></button>
            <button type="button" onClick={() => moveTestimonials(1)} aria-label="Next testimonial"><ChevronRight size={19} /></button>
          </div>
        </div>
        <div className="eb-success-testimonial-note">
          Client testimonials will be displayed here after receiving written approval from the respective clients.
        </div>
      </section>

      <section className="eb-success-cta eb-success-container">
        <div className="eb-success-cta-icon"><TrendingUp size={48} /></div>
        <div className="eb-success-cta-copy"><h2>Be Our Next <em>Success Story</em></h2><p>Discover how eBizz Software can support your business operations.</p></div>
        <a href="/contact" className="eb-success-cta-button">Book a Free Demo <ArrowRight size={18} /></a>
        <div className="eb-success-cta-decoration" />
      </section>
    </main>
  );
}

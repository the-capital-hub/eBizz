
import { useEffect, useRef } from "react";
import {
  Package,
  ShoppingCart,
  Factory,
  Coffee,
  Truck,
  Warehouse,
  ClipboardList,
  Headset,
  ArrowUpRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./IndustriesWeServe.css";

gsap.registerPlugin(ScrollTrigger);

const industries = [
  {
    title: "General Trading Businesses",
    image: "/images/industries/general-trading.webp",
    icon: Package,
    alt: "General trading warehouse and packaged goods",
  },
  {
    title: "Retail Businesses",
    image: "/images/industries/retail.webp",
    icon: ShoppingCart,
    alt: "Modern retail store checkout",
  },
  {
    title: "Manufacturing Companies",
    image: "/images/industries/manufacturing.webp",
    icon: Factory,
    alt: "Industrial manufacturing factory",
  },
  {
    title: "Restaurants & Cafes",
    image: "/images/industries/restaurants-cafes.webp",
    icon: Coffee,
    alt: "Modern restaurant and cafe interior",
  },
  {
    title: "Wholesale Distributors",
    image: "/images/industries/wholesale-distributors.webp",
    icon: Truck,
    alt: "Wholesale distribution warehouse",
  },
  {
    title: "Warehousing & Inventory Businesses",
    image: "/images/industries/warehousing-inventory.webp",
    icon: Warehouse,
    alt: "Warehouse inventory management",
  },
  {
    title: "Project-Based Businesses",
    image: "/images/industries/project-based.webp",
    icon: ClipboardList,
    alt: "Project managers reviewing construction plans",
  },
  {
    title: "Service-Based Businesses",
    image: "/images/industries/service-based.webp",
    icon: Headset,
    alt: "Professional customer support office",
  },
];

function IndustryCard({ industry, index }) {
  const Icon = industry.icon;

  return (
    <article
      className="ebiz-industry-card"
      data-industry-card
    >
      <div className="ebiz-industry-image">
        <img
          src={industry.image}
          alt={industry.alt}
          loading={index < 4 ? "eager" : "lazy"}
          decoding="async"
        />

        <span className="ebiz-industry-image-overlay" />
      </div>

      <div className="ebiz-industry-card-content">
        <div className="ebiz-industry-icon">
          <Icon size={31} strokeWidth={1.9} />
        </div>

        <h3>{industry.title}</h3>

        <span className="ebiz-industry-arrow" aria-hidden="true">
          <ArrowUpRight size={19} strokeWidth={2.2} />
        </span>
      </div>
    </article>
  );
}

export default function IndustriesWeServe() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const headingElements = [
        ".ebiz-industries-label",
        ".ebiz-industries-title",
        ".ebiz-industries-title-line",
      ];

      gsap.from(headingElements, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from("[data-industry-card]", {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ebiz-industries-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="ebiz-industries-section"
      id="industries"
      ref={sectionRef}
    >
      <div className="ebiz-industries-background" />

      <div className="ebiz-industries-corner ebiz-industries-corner-top" />
      <div className="ebiz-industries-corner ebiz-industries-corner-bottom" />

      <div className="ebiz-industries-container">
        <header className="ebiz-industries-heading">
          <div className="ebiz-industries-label">
            <span />
            <strong>Industries We Serve</strong>
            <span />
          </div>

          <h2 className="ebiz-industries-title">
            Solutions Designed for Different{" "}
            <em>Business Industries</em>
          </h2>

          <div className="ebiz-industries-title-line" />
        </header>

        <div className="ebiz-industries-grid">
          {industries.map((industry, index) => (
            <IndustryCard
              key={industry.title}
              industry={industry}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

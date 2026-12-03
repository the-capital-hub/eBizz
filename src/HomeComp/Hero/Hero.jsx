import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Play,
  Layers3,
  Users,
  Settings,
  ChartNoAxesCombined,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";
import "./Hero.css";

const features = [
  { icon: Layers3, title: "ERP", subtitle: "Management", className: "erp-card" },
  { icon: Users, title: "CRM", subtitle: "Solutions", className: "crm-card" },
  { icon: Settings, title: "Business", subtitle: "Automation", className: "automation-card" },
  { icon: ChartNoAxesCombined, title: "Real Time", subtitle: "Analytics", className: "analytics-card" },
];

const trustItems = [
  { icon: Users, number: "500+", label: "Happy Businesses" },
  { icon: Layers3, number: "20+", label: "Industry Solutions" },
  { icon: ChartNoAxesCombined, number: "99.9%", label: "Uptime & Reliability" },
];

const heroSlides = [
  {
    eyebrow: "ALL IN ONE BUSINESS PLATFORM",
    titleLine1: "Digitize, Automate",
    titleLine2: "& Grow Your Business",
    description:
      "Powerful, scalable and easy to use software solutions for modern businesses. Manage operations, customers, teams and growth from one smart platform.",
    image: "/images/home/hero-laptop.png",
    alt: "eBizz Business Dashboard displayed on a laptop",
    visualTitle: "Business Dashboard",
  },
  {
    eyebrow: "CONNECTED BUSINESS OPERATIONS",
    titleLine1: "Manage Everything",
    titleLine2: "With Smart ERP",
    description:
      "Bring inventory, finance, employees, purchasing and daily operations together. Simplify workflows and keep your entire business connected.",
    image: "/images/home/erp-management.png",
    alt: "eBizz ERP Management dashboard displayed on a laptop",
    visualTitle: "ERP Management",
  },
  {
    eyebrow: "DATA DRIVEN DECISIONS",
    titleLine1: "Turn Data Into",
    titleLine2: "Business Growth",
    description:
      "Understand performance with clear reports, revenue trends and actionable insights. Make confident decisions with your business data in one place.",
    image: "/images/home/business-analytics.png",
    alt: "eBizz Business Analytics dashboard displayed on a laptop",
    visualTitle: "Business Analytics",
  },
];

export default function Hero() {
  const heroRef = useRef(null);
  const laptopRef = useRef(null);
  const copyRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = heroSlides[activeSlide];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-badge", { opacity: 0, y: 25, duration: 0.7 })
        .from(".hero-title", { opacity: 0, y: 40, duration: 0.9 }, "-=0.35")
        .from(".hero-description", { opacity: 0, y: 25, duration: 0.7 }, "-=0.5")
        .from(".hero-actions", { opacity: 0, y: 20, duration: 0.6 }, "-=0.4")
        .from(".hero-trust-item", { opacity: 0, y: 20, stagger: 0.15, duration: 0.6 }, "-=0.3")
        .from(".hero-laptop", { opacity: 0, scale: 0.88, x: 45, duration: 1.2 }, "-=1")
        .from(".hero-feature-card", { opacity: 0, scale: 0.8, stagger: 0.15, duration: 0.7 }, "-=0.7");

      gsap.to(".hero-laptop", {
        y: -12, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.to(".hero-feature-card", {
        y: -9, duration: 3, stagger: 0.35, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.to(".hero-orbit", {
        rotation: 360, duration: 35, repeat: -1, ease: "none",
      });
      gsap.to(".hero-glow", {
        opacity: 0.8, scale: 1.12, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Automatically move to the next slide every five seconds.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  // Animate the left-side copy whenever the active slide changes.
  useEffect(() => {
    if (!copyRef.current) return;

    gsap.fromTo(
      copyRef.current,
      { autoAlpha: 0, y: 18 },
      { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out", clearProps: "all" }
    );
  }, [activeSlide]);

  // Animate the dashboard image without moving the background or laptop frame.
  useEffect(() => {
    if (!laptopRef.current) return;

    gsap.fromTo(
      laptopRef.current.querySelector("img"),
      { autoAlpha: 0, x: 28, scale: 0.975 },
      { autoAlpha: 1, x: 0, scale: 1, duration: 0.65, ease: "power2.out", clearProps: "transform" }
    );
  }, [activeSlide]);

  const handleMouseMove = (event) => {
    if (window.innerWidth < 1024 || !heroRef.current || !laptopRef.current) return;

    const rect = heroRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(laptopRef.current, {
      x: x * 16, y: y * 12, duration: 0.6, ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    if (!laptopRef.current) return;
    gsap.to(laptopRef.current, {
      x: 0, y: 0, duration: 0.8, ease: "power3.out",
    });
  };

  return (
    <section
      className="ebizz-hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-bg-overlay" />
      <div className="hero-grid" />
      <div className="hero-glow hero-glow-blue" />
      <div className="hero-glow hero-glow-gold" />

      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />

      <div className="hero-container">
        <div className="hero-left">
          <div className="hero-copy-content" ref={copyRef} aria-live="polite">
            <div className="hero-badge">
              <Sparkles size={17} />
              <span>{currentSlide.eyebrow}</span>
            </div>

            <h1 className="hero-title">
              {currentSlide.titleLine1}
              <br />
              <span>{currentSlide.titleLine2}</span>
            </h1>

            <p className="hero-description">{currentSlide.description}</p>
          </div>

          {/* CTA buttons remain fixed across all slides. */}
          <div className="hero-actions">
            <Link to="/contact" className="hero-demo-button">
              Book a Free Demo
              <ArrowRight size={21} />
            </Link>

            <Link to="/products" className="hero-watch-button">
              <span className="play-circle">
                <Play size={15} fill="currentColor" />
              </span>
              See eBizz in Action
            </Link>
          </div>

          <div className="hero-trust">
            {trustItems.map((item) => {
              const Icon = item.icon;
              return (
                <div className="hero-trust-item" key={item.label}>
                  <div className="trust-top">
                    <Icon size={25} />
                    <strong>{item.number}</strong>
                  </div>
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-visual-glow" />
          <div className="hero-visual-ring" />

          <div className="hero-laptop" ref={laptopRef}>
            <img
              src={currentSlide.image}
              alt={currentSlide.alt}
              fetchPriority={activeSlide === 0 ? "high" : "auto"}
            />
          </div>

          <div className="hero-slide-label" aria-live="polite">
            <span>0{activeSlide + 1}</span>
            <span className="hero-slide-label-divider">/</span>
            <span>03</span>
            <strong>{currentSlide.visualTitle}</strong>
          </div>

          <div className="hero-feature-wrapper">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  className={`hero-feature-card ${feature.className}`}
                  key={feature.title}
                >
                  <div className="feature-icon">
                    <Icon size={27} />
                  </div>
                  <div className="feature-text">
                    <strong>{feature.title}</strong>
                    <span>{feature.subtitle}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="hero-pagination" role="tablist" aria-label="Hero slides">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.visualTitle}
            type="button"
            className={index === activeSlide ? "pagination-active" : ""}
            onClick={() => setActiveSlide(index)}
            aria-label={`Show ${slide.visualTitle}`}
            aria-selected={index === activeSlide}
            role="tab"
          />
        ))}
      </div>

      <div className="hero-bottom-border" />
    </section>
  );
}

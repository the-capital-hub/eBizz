
import { useEffect, useRef } from "react";
import {
  Layers3,
  Expand,
  Factory,
  RefreshCw,
  Network,
  ChartNoAxesCombined,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./WhyChoose.css";

gsap.registerPlugin(ScrollTrigger);

const leftBenefits = [
  {
    title: "Integrated",
    subtitle: "Business Management",
    icon: Layers3,
  },
  {
    title: "Flexible &",
    subtitle: "Scalable Solutions",
    icon: Expand,
  },
  {
    title: "Industry-Specific",
    subtitle: "Functionality",
    icon: Factory,
  },
];

const rightBenefits = [
  {
    title: "Continuous",
    subtitle: "Software Updates",
    icon: RefreshCw,
  },
  {
    title: "Multi-Branch",
    subtitle: "Management",
    icon: Network,
  },
  {
    title: "Business Reporting",
    subtitle: "& Insights",
    icon: ChartNoAxesCombined,
  },
];

function BenefitCard({ item, index }) {
  const Icon = item.icon;

  return (
    <article className="ebiz-benefit-card">
      <div className="ebiz-benefit-icon">
        <Icon size={35} strokeWidth={2} />
      </div>

      <div className="ebiz-benefit-content">
        <h3>{item.title}</h3>
        <h3>{item.subtitle}</h3>
        <span className="ebiz-benefit-underline" />
      </div>
    </article>
  );
}

export default function WhyChoose() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".ebiz-why-label, .ebiz-why-title, .ebiz-why-description", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      });

      gsap.from(".ebiz-left-cards .ebiz-benefit-card", {
        x: -45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ebiz-why-layout",
          start: "top 78%",
        },
      });

      gsap.from(".ebiz-right-cards .ebiz-benefit-card", {
        x: 45,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ebiz-why-layout",
          start: "top 78%",
        },
      });

      gsap.from(".ebiz-laptop-image", {
        y: 45,
        opacity: 0,
        scale: 0.94,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ebiz-why-layout",
          start: "top 78%",
        },
      });

      gsap.to(".ebiz-laptop-image", {
        y: -7,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".ebiz-gold-orbit", {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".ebiz-podium-light", {
        opacity: 0.5,
        scale: 1.12,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="ebiz-why-section"
      id="why-choose"
      ref={sectionRef}
    >
      <div className="ebiz-why-bg" />

      <div className="ebiz-corner ebiz-corner-top" />
      <div className="ebiz-corner ebiz-corner-bottom" />

      <div className="ebiz-why-container">

        {/* Heading */}
        <header className="ebiz-why-heading">
          <div className="ebiz-why-label">
            <span />
            <strong>Why Choose eBizz Software</strong>
            <span />
          </div>

          <h2 className="ebiz-why-title">
            Technology That Simplifies{" "}
            <em>Your Business</em>
          </h2>

          <p className="ebiz-why-description">
            At eBizz, we understand the challenges businesses face
            when managing multiple departments, disconnected systems,
            and everyday operations. Our integrated software solutions
            help bring your business activities together in one place.
          </p>
        </header>

        {/* Main layout */}
        <div className="ebiz-why-layout">

          {/* Left benefits */}
          <div className="ebiz-why-column ebiz-left-cards">
            {leftBenefits.map((item, index) => (
              <BenefitCard
                key={item.title}
                item={item}
                index={index}
              />
            ))}
          </div>

          {/* Centre laptop */}
          <div className="ebiz-why-visual">

            <div className="ebiz-gold-orbit" />

            <div className="ebiz-inner-glow" />

            <div className="ebiz-laptop-wrap">
              <img
                className="ebiz-laptop-image"
                src="/images/home/business-analytics.png"
                alt="eBizz integrated business management dashboard"
                loading="lazy"
              />
            </div>

            <div className="ebiz-podium">
              <div className="ebiz-podium-light" />
              <div className="ebiz-podium-top" />
              <div className="ebiz-podium-base" />
            </div>

          </div>

          {/* Right benefits */}
          <div className="ebiz-why-column ebiz-right-cards">
            {rightBenefits.map((item, index) => (
              <BenefitCard
                key={item.title}
                item={item}
                index={index + 3}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

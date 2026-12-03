
import { useEffect, useRef } from "react";

import {
  Award,
  Users,
  Layers3,
  Workflow,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./BusinessImpact.css";

gsap.registerPlugin(ScrollTrigger);

const impactData = [
  {
    id: 1,
    value: "8+",
    title: "Years of Organizational Experience",
    icon: Award,
    position: "impact-left-top",
  },
  {
    id: 2,
    value: "5,000+",
    title: "Users",
    icon: Users,
    position: "impact-right-top",
  },
  {
    id: 3,
    value: null,
    title: "Multiple Industry Solutions",
    icon: Layers3,
    position: "impact-left-bottom",
  },
  {
    id: 4,
    value: null,
    title: "Integrated ERP & CRM Capabilities",
    icon: Workflow,
    position: "impact-right-bottom",
  },
];

const ImpactCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <article className={`impact-card ${item.position}`}>

      <div className="impact-card-top">

        <div className="impact-card-icon">
          <Icon size={25} strokeWidth={1.8} />
        </div>

        <span className="impact-card-number">
          0{item.id}
        </span>

      </div>

      {item.value && (
        <div className="impact-card-value">
          {item.value}
        </div>
      )}

      <h3>{item.title}</h3>

      <div className="impact-card-bottom-line"></div>

    </article>
  );
};

const BusinessImpact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(
          [".impact-heading-content", ".impact-card"],
          {
            opacity: 1,
            visibility: "visible",
            clearProps: "transform",
          }
        );

        return;
      }

      // Initial visibility safeguard
      gsap.set(".impact-heading-content", {
        opacity: 1,
        visibility: "visible",
      });

      gsap.set(".impact-card", {
        opacity: 1,
        visibility: "visible",
      });

      // Main entrance animation
      const introTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });

      introTimeline
        .from(".impact-heading-content", {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: "power3.out",
        })
        .from(
          ".impact-card",
          {
            opacity: 0,
            y: 35,
            scale: 0.95,
            duration: 0.75,
            stagger: 0.15,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.3"
        );

      // Background movement
      gsap.to(".impact-background-motion", {
        scale: 1.045,
        duration: 12,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Ambient glow movement
      gsap.to(".impact-orbit-glow", {
        opacity: 0.8,
        scale: 1.12,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      className="business-impact-section"
      id="business-impact"
      ref={sectionRef}
    >

      {/* Background */}
      <div className="impact-background-motion"></div>

      {/* Dark overlay */}
      <div className="impact-background-overlay"></div>

      {/* Ambient glow */}
      <div className="impact-orbit-glow"></div>

      {/* Heading */}
      <div className="impact-heading-content">

        <span className="impact-subtitle">
          <span className="impact-subtitle-line"></span>

          OUR BUSINESS IMPACT

          <span className="impact-subtitle-line"></span>
        </span>

        <h2>
          Helping Businesses
          <span> Work Better</span>
        </h2>

        <p>
          Integrated solutions that bring business
          operations together.
        </p>

      </div>

      {/* Cards */}
      <div className="impact-stage">

        {impactData.map((item) => (
          <ImpactCard
            key={item.id}
            item={item}
          />
        ))}

      </div>

      {/* Bottom decoration */}
      <div className="impact-bottom-glow"></div>

    </section>
  );
};

export default BusinessImpact;

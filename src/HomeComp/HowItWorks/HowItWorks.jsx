
import { useEffect, useRef } from "react";
import {
  Users,
  Layers3,
  Settings,
  GraduationCap,
  Headset,
  ArrowRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./HowItWorks.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Understand Your Business",
    description:
      "We understand your business model, challenges, and operational requirements.",
    image: "/images/how-it-works/understand-business.webp",
    Icon: Users,
  },
  {
    number: "02",
    title: "Identify the Right Solution",
    description:
      "We recommend the relevant ERP, CRM, POS, and accounting modules.",
    image: "/images/how-it-works/right-solution.webp",
    Icon: Layers3,
  },
  {
    number: "03",
    title: "Implementation & Setup",
    description:
      "Configure the software according to your business workflow.",
    image: "/images/how-it-works/implementation.webp",
    Icon: Settings,
  },
  {
    number: "04",
    title: "Training & Onboarding",
    description:
      "Help your team understand and use the platform.",
    image: "/images/how-it-works/training.webp",
    Icon: GraduationCap,
  },
  {
    number: "05",
    title: "Ongoing Support",
    description:
      "Assist with software updates, improvements, and technical support.",
    image: "/images/how-it-works/support.webp",
    Icon: Headset,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      const headerItems = gsap.utils.toArray(".how-header-animate");

      gsap.from(headerItems, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".how-header",
          start: "top 86%",
          once: true,
        },
      });

      gsap.from(".process-card", {
        y: 45,
        opacity: 0,
        scale: 0.97,
        duration: 0.75,
        stagger: 0.13,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".process-grid",
          start: "top 84%",
          once: true,
        },
      });

      // Draw the golden curve on scroll.
      gsap.fromTo(
        ".gold-wave-main",
        { strokeDashoffset: 1800 },
        {
          strokeDashoffset: 0,
          duration: 2.4,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: ".how-wave",
            start: "top 95%",
            once: true,
          },
        }
      );

      // Moving highlight along the golden wave.
      gsap.to(".gold-wave-highlight", {
        strokeDashoffset: -180,
        duration: 5,
        repeat: -1,
        ease: "none",
      });

      // Subtle second wave movement.
      gsap.to(".gold-wave-secondary", {
        x: -18,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="how-section"
      id="how-it-works"
      ref={sectionRef}
    >
      <div className="how-bg-glow how-bg-glow-one" />
      <div className="how-bg-glow how-bg-glow-two" />
      <div className="how-grid-pattern" />

      <div className="how-container">
        <header className="how-header">
          <div className="how-eyebrow how-header-animate">
            <span className="eyebrow-line" />
            <span>HOW EBIZZ WORKS</span>
            <span className="eyebrow-line" />
          </div>

          <h2 className="how-title how-header-animate">
            From Business Complexity to
            <span> Operational Clarity</span>
          </h2>

          <p className="how-description how-header-animate">
            A simple, structured process to help your business
            run smarter, faster, and more efficiently with eBizz.
          </p>

          <div className="how-heading-accent how-header-animate" />
        </header>

        <div className="process-grid">
          {steps.map(({ number, title, description, image, Icon }) => (
            <article className="process-card" key={number}>
              <div className="process-image">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  decoding="async"
                />

                <div className="process-image-shade" />

                <span className="process-number">{number}</span>
              </div>

              <div className="process-content">
                <div className="process-icon">
                  <Icon size={26} strokeWidth={1.8} />
                </div>

                <h3>{title}</h3>

                <span className="process-divider" />

                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Decorative animated golden curve */}
      <div className="how-wave" aria-hidden="true">
        <svg
          className="how-wave-svg"
          viewBox="0 0 1600 115"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="howGoldGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#B77919" />
              <stop offset="35%" stopColor="#FFE59A" />
              <stop offset="65%" stopColor="#E5A52D" />
              <stop offset="100%" stopColor="#FFD66C" />
            </linearGradient>

            <linearGradient
              id="howWaveShine"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#FFF5C9" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>

          <path
            className="gold-wave-shadow"
            d="M-40 27 C180 135 340 95 520 57 S850 17 1050 75 S1370 112 1640 24"
          />

          <path
            className="gold-wave-secondary"
            d="M-40 17 C180 115 340 83 520 45 S850 9 1050 65 S1370 100 1640 15"
          />

          <path
            className="gold-wave-main"
            d="M-40 17 C180 115 340 83 520 45 S850 9 1050 65 S1370 100 1640 15"
          />

          <path
            className="gold-wave-highlight"
            d="M-40 17 C180 115 340 83 520 45 S850 9 1050 65 S1370 100 1640 15"
          />
        </svg>
      </div>
    </section>
  );
}

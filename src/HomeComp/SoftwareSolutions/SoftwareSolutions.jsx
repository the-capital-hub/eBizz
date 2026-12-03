import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Boxes,
  Factory,
  ShoppingCart,
  Layers3,
  UsersRound,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./SoftwareSolutions.css";

gsap.registerPlugin(ScrollTrigger);

const solutions = [
  {
    id: "general-trading-erp",
    title: "General Trading ERP",
    description:
      "Manage purchases, sales, inventory and finance with complete business visibility.",
    image: "/images/solutions/general-trading-erp.webp",
    imageAlt: "General trading ERP software dashboard on a laptop",
    icon: Boxes,
    to: "/products/general-trading-erp",
  },
  {
    id: "manufacturing-erp",
    title: "Manufacturing ERP",
    description:
      "Streamline production, inventory, quality and cost with real time control.",
    image: "/images/solutions/manufacturing-erp.webp",
    imageAlt: "Manufacturing ERP production dashboard in a factory",
    icon: Factory,
    to: "/products/manufacturing-erp",
  },
  {
    id: "retail-pos",
    title: "Retail POS Billing Software",
    description:
      "Fast, simple and reliable billing with inventory and store management.",
    image: "/images/solutions/retail-pos.webp",
    imageAlt: "Retail point of sale billing software",
    icon: ShoppingCart,
    to: "/products/retail-pos",
  },
  {
    id: "project-services-erp",
    title: "Project Services ERP",
    description:
      "Plan, execute and manage projects, resources, timesheets and billing with ease.",
    image: "/images/solutions/project-services-erp.webp",
    imageAlt: "Project services ERP dashboard and planning workspace",
    icon: Layers3,
    to: "/products/project-services-erp",
  },
  {
    id: "crm-software",
    title: "CRM Software",
    description:
      "Manage leads, customers and sales with a powerful and intuitive CRM.",
    image: "/images/solutions/crm-software.webp",
    imageAlt: "CRM software customer and sales pipeline dashboard",
    icon: UsersRound,
    to: "/products/crm",
  },
  {
    id: "ecommerce-solutions",
    title: "eCommerce Solutions",
    description:
      "Launch and manage your online store with products, orders, payments and delivery.",
    image: "/images/solutions/ecommerce-solutions.webp",
    imageAlt: "eCommerce store and order management dashboard",
    icon: ShoppingBag,
    to: "/products/ecommerce",
  },
];

function SolutionCard({ solution, index }) {
  const Icon = solution.icon;

  return (
    <article className="ebizz-solution-card" data-card-index={index}>
      <div className="ebizz-solution-copy">
        <div className="ebizz-solution-icon">
          <Icon size={25} strokeWidth={1.9} />
          <span className="ebizz-icon-orbit" />
        </div>

        <span className="ebizz-solution-kicker">eBizz Business Suite</span>
        <h3>{solution.title}</h3>
        <p>{solution.description}</p>

        <Link to={solution.to} className="ebizz-solution-link">
          <span>Learn More</span>
          <ArrowRight size={17} />
        </Link>
      </div>

      <div className="ebizz-solution-image">
        <img
          src={solution.image}
          alt={solution.imageAlt}
          loading={index < 2 ? "eager" : "lazy"}
        />
        <span className="ebizz-image-tint" />
        <span className="ebizz-image-gold-sweep" />
        <span className="ebizz-image-corner" />
      </div>
    </article>
  );
}

export default function SoftwareSolutions() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".ebizz-solutions-eyebrow", {
          opacity: 0,
          y: 18,
          duration: 0.55,
        })
        .from(
          ".ebizz-solutions-heading h2",
          { opacity: 0, y: 30, duration: 0.75 },
          "-=0.25"
        )
        .from(
          ".ebizz-solutions-heading p",
          { opacity: 0, y: 18, duration: 0.6 },
          "-=0.4"
        )
        .from(
          ".ebizz-solution-card",
          {
            opacity: 0,
            y: 46,
            scale: 0.975,
            duration: 0.75,
            stagger: {
              each: 0.12,
              from: "start",
              grid: "auto",
            },
            clearProps: "opacity,transform",
          },
          "-=0.15"
        );

      gsap.to(".ebizz-solutions-heading .ebizz-solutions-eyebrow span", {
        scaleX: 1.18,
        transformOrigin: "center",
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ebizz-solutions-section" ref={sectionRef}>
      <div className="ebizz-solutions-background" aria-hidden="true" />
      <div className="ebizz-solutions-light-orb solutions-orb-one" aria-hidden="true" />
      <div className="ebizz-solutions-light-orb solutions-orb-two" aria-hidden="true" />

      <div className="ebizz-solutions-container">
        <header className="ebizz-solutions-heading">
          <div className="ebizz-solutions-eyebrow">
            <span />
            <strong>
              <Sparkles size={14} />
              Our Software Solutions
            </strong>
            <span />
          </div>

          <h2>
            Powerful ERP and Business Software
            <em>for Growing Businesses</em>
          </h2>

          <p>
            A complete suite of business solutions to manage trading,
            manufacturing, retail, projects, customers and online sales,
            all in one connected ecosystem.
          </p>
        </header>

        <div className="ebizz-solutions-grid">
          {solutions.map((solution, index) => (
            <SolutionCard
              key={solution.id}
              solution={solution}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

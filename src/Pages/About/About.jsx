
import React from "react";
import {
  Target,
  Eye,
  Search,
  Layers3,
  Settings,
  TrendingUp,
  Handshake,
} from "lucide-react";

import "./About.css";

const approachSteps = [
  {
    title: "Understand",
    description: "Understand the customer's business requirements.",
    icon: Search,
  },
  {
    title: "Deliver",
    description: "Deliver relevant and practical software solutions.",
    icon: Layers3,
  },
  {
    title: "Simplify",
    description: "Simplify complex business processes.",
    icon: Settings,
  },
  {
    title: "Improve",
    description: "Provide continuous product improvements.",
    icon: TrendingUp,
  },
  {
    title: "Build Relationships",
    description: "Build long-term customer relationships.",
    icon: Handshake,
  },
];

const About = () => {
  return (
    <main className="about-page">

      {/* HERO BANNER */}
      <section className="about-hero">
        <div className="about-hero-image" />
        <div className="about-hero-overlay" />

        <div className="about-hero-content">
          <div className="about-breadcrumb">
            <a href="/">Home</a>
            <span>›</span>
            <span>About Us</span>
          </div>

          <h1>
            About <span>eBizz</span>
            <br />
            Software
          </h1>

          <p>
            Simplifying Business Operations
            <br />
            Through Smart Technology.
          </p>

          <span className="about-gold-line" />
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="about-who-section">
        <div className="about-who-container">

          <div className="about-who-image-wrap">
            <div className="about-image-frame" />
            <div className="about-image-dots" />

            <img
              src="/images/about/about-team.png"
              alt="Business professionals collaborating in an office"
              className="about-team-image"
              loading="lazy"
            />
          </div>

          <div className="about-who-content">
            <div className="about-section-label">
              WHO WE ARE
            </div>

            <span className="about-small-line" />

            <p>
              eBizz Software provides integrated business management
              solutions designed to help organizations manage their
              operations efficiently. We specialize in ERP, CRM,
              accounting, inventory management, POS billing,
              manufacturing, and eCommerce solutions.
            </p>

            <p>
              Our goal is to help businesses move away from
              disconnected systems and manual processes toward a
              centralized and structured business management
              environment.
            </p>

            <p>
              With experience across general trading, retail,
              manufacturing, and service industries, we focus on
              delivering flexible solutions that address real-world
              business challenges.
            </p>
          </div>

        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-mission-section">
        <div className="about-mission-container">

          <article className="about-mission-card">
            <div className="about-mission-icon">
              <Target size={62} strokeWidth={1.5} />
            </div>

            <div className="about-mission-content">
              <h2>
                Our <span>Mission</span>
              </h2>

              <p>
                To empower businesses with practical, reliable,
                and integrated software solutions that simplify
                operations, improve efficiency, and support
                sustainable business growth.
              </p>
            </div>
          </article>

          <div className="about-mission-divider" />

          <article className="about-mission-card">
            <div className="about-mission-icon">
              <Eye size={62} strokeWidth={1.5} />
            </div>

            <div className="about-mission-content">
              <h2>
                Our <span>Vision</span>
              </h2>

              <p>
                To become a trusted technology partner for businesses
                by continuously developing innovative, scalable,
                and user-friendly business management solutions.
              </p>
            </div>
          </article>

        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="about-approach-section">
        <div className="about-approach-container">

          <div className="about-approach-heading">
            <div className="about-section-label">
              OUR APPROACH
            </div>

            <h2>
              A Practical Approach to{" "}
              <span>Business Solutions</span>
            </h2>
          </div>

          <div className="about-approach-timeline">
            <div className="about-timeline-line" />

            {approachSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <article
                  className="about-approach-step"
                  key={step.title}
                >
                  <div className="about-step-icon">
                    <Icon size={34} strokeWidth={1.7} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* WHY BUSINESSES TRUST US */}
      <section className="about-trust-section">
        <div className="about-trust-container">

          <div className="about-trust-heading">
            <div className="about-section-label">
              WHY BUSINESSES TRUST US
            </div>

            <h2>
              Technology That Makes
              <br />
              Business Management
              <br />
              <span>Easier</span>
            </h2>
          </div>

          <div className="about-trust-divider" />

          <div className="about-trust-content">
            <p>
              We believe that software should make business
              management easier, not more complicated. Our approach
              focuses on flexibility, usability, integration, and
              continuous improvement.
            </p>
          </div>

        </div>

        <div className="about-trust-decoration" />
      </section>

    </main>
  );
};

export default About;


import {
  CalendarDays,
  Headset,
  ArrowUpRight,
} from "lucide-react";

import "./CTASection.css";

const CTASection = () => {
  return (
    <section className="cta-section" id="contact">

      {/* Background overlay */}
      <div className="cta-overlay"></div>

      {/* Decorative lights */}
      <div className="cta-light cta-light-one"></div>
      <div className="cta-light cta-light-two"></div>

      <div className="cta-container">

        {/* Left content */}
        <div className="cta-content">

          <div className="cta-eyebrow">
            <span className="cta-eyebrow-line"></span>
            <span>LET'S GROW TOGETHER</span>
          </div>

          <h2 className="cta-heading">
            Ready to Simplify Your
            <span>Business Operations?</span>
          </h2>

          <div className="cta-underline"></div>

          <p className="cta-description">
            Discover how eBizz can help your business streamline
            processes, improve productivity, and manage operations
            more efficiently.
          </p>

          <div className="cta-actions">

            <a
              href="mailto:info@ebizzsoftware.in?subject=Book%20a%20Free%20Demo"
              className="cta-button cta-button-primary"
            >
              <CalendarDays size={19} />

              <span>Book a Free Demo</span>

              <ArrowUpRight
                size={18}
                className="cta-arrow"
              />
            </a>

            <a
              href="tel:+919916361104"
              className="cta-button cta-button-secondary"
            >
              <Headset size={19} />
              <span>Talk to Our Team</span>
            </a>

          </div>

          <div className="cta-bottom-note">
            <span className="cta-note-dot"></span>

            <span>
              One Integrated Platform. Multiple Business Solutions.
            </span>
          </div>

        </div>

      </div>

      {/* Bottom golden decoration */}
      <div className="cta-bottom-line"></div>

    </section>
  );
};

export default CTASection;

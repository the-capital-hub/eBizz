
import {
  ArrowRight,
  ArrowUpRight,
  Headphones,
  ShieldCheck,
  Layers3,
  Zap,
  Mail,
  MapPin,
  Phone,
  
} from "lucide-react";
import {
  FaLinkedinIn,
  FaYoutube,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";

import "./Footer.css";

const productLinks = [
  { label: "General Trading ERP", path: "/products/general-trading-erp" },
  { label: "Manufacturing ERP", path: "/products/manufacturing-erp" },
  { label: "Retail POS Billing", path: "/products/retail-pos" },
  { label: "Project Services ERP", path: "/products/project-services-erp" },
  { label: "CRM Software", path: "/products/crm" },
  { label: "Accounting & Inventory", path: "/products/accounting-inventory" },
  { label: "eCommerce Solutions", path: "/products/ecommerce" },
];

const solutionLinks = [
  { label: "General Trading", path: "/industries/general-trading" },
  { label: "Manufacturing", path: "/industries/manufacturing" },
  { label: "Retail Businesses", path: "/industries/retail" },
  { label: "Restaurants & Cafes", path: "/industries/restaurants" },
  { label: "Wholesale & Distribution", path: "/industries/wholesale" },
  { label: "Service Businesses", path: "/industries/services" },
];

const resourceLinks = [
  { label: "Blog & Insights", path: "/blog" },
  { label: "FAQs", path: "/faq" },
  { label: "Client Success Stories", path: "/success-stories" },
  { label: "Pricing", path: "/pricing" },
];

const companyLinks = [
  { label: "About eBizz", path: "/about" },
  { label: "Our Services", path: "/services" },
  { label: "Our Products", path: "/products" },
  { label: "Contact Us", path: "/contact" },
];

const trustFeatures = [
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Dedicated and responsive help",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Secure",
    description: "Designed for dependable operations",
  },
  {
    icon: Layers3,
    title: "Scalable Solutions",
    description: "Grow with your business",
  },
  {
    icon: Zap,
    title: "Business Efficiency",
    description: "Automate and simplify workflows",
  },
];

const socialLinks = [
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    url: null,
  },
  {
    icon: FaYoutube,
    label: "YouTube",
    url: null,
  },
  {
    icon: FaFacebookF,
    label: "Facebook",
    url: null,
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    url: null,
  },
];

const FooterColumn = ({ title, links }) => {
  return (
    <div className="footer-column">
      <h3 className="footer-column-title">{title}</h3>

      <span className="footer-title-line"></span>

      <ul>
        {links.map((item) => (
          <li key={item.label}>
            <Link to={item.path}>
              <ArrowRight size={15} />
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleNewsletter = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage("Thank you! Newsletter integration will be connected later.");
    setEmail("");
  };

  return (
    <footer className="ebizz-footer">

      {/* DECORATIVE BACKGROUND */}
      <div className="footer-glow footer-glow-one"></div>
      <div className="footer-glow footer-glow-two"></div>

      {/* MAIN FOOTER */}
      <div className="footer-main">

        <div className="footer-container">

          {/* BRAND COLUMN */}
          <div className="footer-brand">

            <Link to="/" className="footer-logo">
              <img
                src="/images/footer-logo.png"
                alt="eBizz Software"
              />
            </Link>

            <p className="footer-brand-description">
              Smart, integrated and scalable business software
              to streamline your operations and drive growth.
            </p>

            <div className="footer-brand-accent"></div>

            <div className="footer-contact-info">
              <a href="mailto:info@ebizzsoftware.in">
                <Mail size={17} />
                info@ebizzsoftware.in
              </a>

              <a href="tel:+919916361104">
                <Phone size={17} />
                +91 9916361104
              </a>

              <div>
                <MapPin size={17} />
                Bengaluru, Karnataka, India
              </div>
            </div>

          </div>

          {/* PRODUCTS */}
          <FooterColumn
            title="Products"
            links={productLinks}
          />

          {/* SOLUTIONS */}
          <FooterColumn
            title="Solutions"
            links={solutionLinks}
          />

          {/* RESOURCES */}
          <FooterColumn
            title="Resources"
            links={resourceLinks}
          />

          {/* COMPANY */}
          <FooterColumn
            title="Company"
            links={companyLinks}
          />

          {/* NEWSLETTER */}
          <div className="footer-newsletter">

            <h3>Stay Updated</h3>

            <p>
              Get product updates, industry insights and
              exclusive resources from eBizz Software.
            </p>

            <form
              className="newsletter-form"
              onSubmit={handleNewsletter}
            >
              <div className="newsletter-input-wrap">
                <Mail size={19} />

                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setMessage("");
                  }}
                  aria-label="Email address"
                  required
                />

                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRight size={21} />
                </button>
              </div>

              {message && (
                <p className="newsletter-message" role="status">
                  {message}
                </p>
              )}
            </form>

            <div className="newsletter-note">
              <ShieldCheck size={15} />
              Your information stays private.
            </div>

          </div>

        </div>
      </div>

      {/* TRUST FEATURES */}
      <div className="footer-trust-section">
        <div className="footer-container trust-container">

          {trustFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div className="trust-item" key={feature.title}>
                <div className="trust-icon">
                  <Icon size={32} strokeWidth={1.7} />
                </div>

                <div className="trust-content">
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="footer-bottom">
        <div className="footer-container footer-bottom-inner">

          <p className="footer-copyright">
            © {new Date().getFullYear()} eBizz Software.
            All Rights Reserved.
          </p>

          <div className="footer-legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms & Conditions</Link>
            <Link to="/refund-policy">Refund Policy</Link>
          </div>

          <div className="footer-socials">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return social.url ? (
                <a
                  href={social.url}
                  key={social.label}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <Icon size={20} />
                </a>
              ) : (
                <span
                  className="social-placeholder"
                  key={social.label}
                  aria-label={`${social.label} link pending`}
                  title={`${social.label} link to be configured`}
                >
                  <Icon size={20} />
                </span>
              );
            })}
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;

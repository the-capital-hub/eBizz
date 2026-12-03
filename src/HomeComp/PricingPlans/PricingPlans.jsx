
import React from "react";
import {
  Monitor,
  ShoppingCart,
  Layers3,
  Globe,
  Store,
  BriefcaseBusiness,
  Check,
  ArrowRight,
  Star,
} from "lucide-react";

import "./PricingPlans.css";

const pricingPlans = [
  {
    id: 1,
    name: "POS Billing",
    price: "1,500",
    billing: "month",
    icon: Store,
    featured: false,
    button: "Order now",
    features: [
      "Basic POS Billing software for up to 2 users",
      "Billing and Sales management software",
      "Menu Personalization for basic needs",
      "No more struggling alone",
    ],
  },
  {
    id: 2,
    name: "POS Billing with Website",
    price: "3,000",
    billing: "month",
    icon: Monitor,
    featured: true,
    button: "Start now",
    features: [
      "Complete accounting software for any size team",
      "Get access to all accounting modules",
      "Personalization options are limited",
      "24/7 Email Assistance",
    ],
  },
  {
    id: 3,
    name: "CRM & ERP",
    price: "45,000",
    billing: "month",
    icon: Layers3,
    featured: false,
    button: "Contact Us Today",
    features: [
      "Unleash the full potential of CRM & ERP with our support",
      "Get access to all accounting modules and features",
      "Personalize to your heart's content",
      "Round-the-clock toll-free support",
    ],
  },
  {
    id: 4,
    name: "Website",
    price: "15,000",
    billing: "Yearly",
    icon: Globe,
    featured: false,
    button: "Order now",
    features: [
      "Basic Website with .in Domain & Standard 5 Pages",
      "Home/ About Us/ Contact Us/ Gallery / Services",
      "Personalization for basic needs",
      "Content to be Provided by customer / 3 Templates",
    ],
  },
  {
    id: 5,
    name: "eCommerce",
    price: "45,000",
    billing: "Yearly",
    icon: ShoppingCart,
    featured: true,
    button: "Start now",
    features: [
      "eCommerce with Backend Inventory",
      "Product Images and Payment Gateway",
      "Personalization options are limited",
      "24/7 Email Assistance",
    ],
  },
  {
    id: 6,
    name: "eCommerce Advanced",
    price: "145,000",
    billing: "Yearly",
    icon: BriefcaseBusiness,
    featured: false,
    button: "Contact Us Today",
    features: [
      "Unleash the full potential of eCommerce",
      "Get access to Sales, Purchase, Inventory & Accounting, Payment Gateway",
      "Personalize to your heart's content",
      "Round-the-clock toll-free support",
    ],
  },
];

const PricingCard = ({ plan }) => {
  const Icon = plan.icon;

  return (
    <article
      className={`pricing-card ${
        plan.featured ? "pricing-card-featured" : ""
      }`}
    >
      {plan.featured && (
        <div className="pricing-popular">
          <Star size={15} fill="currentColor" />
          <span>Popular</span>
        </div>
      )}

      <div className="pricing-card-header">
        <div className="pricing-icon">
          <Icon size={30} strokeWidth={1.8} />
        </div>

        <h3>{plan.name}</h3>
      </div>

      <div className="pricing-price-box">
        <div className="pricing-price">
          <span className="currency">₹</span>
          <span className="amount">{plan.price}</span>
          <span className="decimal">.00</span>
        </div>

        <span className="pricing-duration">
          / {plan.billing}
        </span>
      </div>

      <ul className="pricing-features">
        {plan.features.map((feature, index) => (
          <li key={index}>
            <span className="feature-check">
              <Check size={13} strokeWidth={3} />
            </span>

            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="pricing-card-footer">
        <p>Instant setup, satisfied.</p>

        <a
          href="/contactus"
          className={`pricing-button ${
            plan.featured ? "pricing-button-dark" : ""
          }`}
        >
          <span>{plan.button}</span>
          <ArrowRight size={18} />
        </a>
      </div>
    </article>
  );
};

const PricingPlans = () => {
  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-bg-decoration pricing-bg-top" />
      <div className="pricing-bg-decoration pricing-bg-bottom" />

      <div className="pricing-container">
        <div className="pricing-heading">
          <span className="pricing-eyebrow">
            <span />
            EBIZZ SOFTWARE
            <span />
          </span>

          <h2>
            Our Pricing <span>Plans</span>
          </h2>

          <p>
            Choose the right solution for your business.
          </p>
        </div>

        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="pricing-bottom-note">
          <span className="note-line" />
          <p>
            Find the right business solution with eBizz Software
          </p>
          <span className="note-line" />
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;

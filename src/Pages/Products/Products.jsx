import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Calculator,
  ChartNoAxesCombined,
  Factory,
  Globe2,
  Headphones,
  Layers3,
  Package,
  ShieldCheck,
  ShoppingCart,
  Store,
  Truck,
  Users,
  ClipboardList,
} from "lucide-react";
import "./Products.css";

const products = [
  {
    number: "01",
    title: "General Trading ERP",
    description:
      "Manage your trading business through a centralised business management platform.",
    image: "/images/products/general-trading.webp",
    alt: "Warehouse professional managing inventory with a tablet",
    icon: Truck,
    tags: ["Sales", "Purchases", "Inventory"],
    path: "/products/general-trading-erp",
  },
  {
    number: "02",
    title: "Manufacturing ERP",
    description:
      "Manage production processes, raw materials, inventory and finished goods.",
    image: "/images/products/manufacturing.webp",
    alt: "Manufacturing professional managing factory operations",
    icon: Factory,
    tags: ["Production", "Materials", "Planning"],
    path: "/products/manufacturing-erp",
  },
  {
    number: "03",
    title: "Retail POS Billing Software",
    description:
      "Manage retail stores, restaurants and point of sale operations with an easy to use billing solution.",
    image: "/images/products/retail.webp",
    alt: "Retail employee using a POS billing system",
    icon: Store,
    tags: ["Billing", "Sales", "Retail"],
    path: "/products/retail-pos-billing",
  },
  {
    number: "04",
    title: "Project Services ERP",
    description:
      "Manage projects, services, quotations, purchases and operational activities.",
    image: "/images/products/project-based.webp",
    alt: "Project team reviewing project plans",
    icon: ClipboardList,
    tags: ["Projects", "Tasks", "Services"],
    path: "/products/project-services-erp",
  },
  {
    number: "05",
    title: "CRM Software",
    description:
      "Build stronger customer relationships and streamline your sales activities.",
    image: "/images/products/service-based.webp",
    alt: "Customer support professional working in an office",
    icon: Users,
    tags: ["Leads", "Customers", "Follow ups"],
    path: "/products/crm-software",
  },
  {
    number: "06",
    title: "Accounting Software",
    description:
      "Manage financial transactions, invoices, payments and business accounts.",
    image: "/images/products/wholesale-distributors.webp",
    alt: "Wholesale distribution business operations",
    icon: Calculator,
    tags: ["GST", "Invoices", "Reports"],
    path: "/products/accounting-inventory",
  },
  {
    number: "07",
    title: "Inventory & Warehouse Management",
    description:
      "Manage stock movements, warehouses, product records and inventory operations.",
    image: "/images/products/warehousing-inventory.webp",
    alt: "Warehouse inventory and stock management",
    icon: Boxes,
    tags: ["Stock", "Warehouse", "Transfers"],
    path: "/products/accounting-inventory",
  },
  {
    number: "08",
    title: "eCommerce Solutions",
    description:
      "Take your business online with an eCommerce website integrated with your business operations.",
    image: "/images/products/restaurants-cafes.webp",
    alt: "Modern business customer experience",
    icon: Globe2,
    tags: ["Online Store", "Orders", "Payments"],
    path: "/products/ecommerce-solutions",
  },
];

const benefits = [
  {
    icon: Layers3,
    title: "Integrated Solutions",
    description: "One platform for all key business operations.",
  },
  {
    icon: ShoppingCart,
    title: "Industry Ready",
    description: "Designed for trading, manufacturing, retail and services.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Flexible & Scalable",
    description: "Grows with your business needs.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Secure",
    description: "Trusted, stable and business focused.",
  },
];

function ProductsHero() {
  return (
    <section className="products-hero">
      <div className="products-hero-background" />

      <div className="products-container products-hero-grid">
        <div className="products-hero-content">
          <div className="products-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Products</span>
          </div>

          <div className="products-eyebrow">
            <span />
            BUSINESS MANAGEMENT SOFTWARE
          </div>

          <h1>
            Our Products &
            <br />
            Software <span>Solutions</span>
          </h1>

          <p>
            Explore our range of business software products designed to
            support different operational requirements. Whether you manage a
            retail outlet, trading company, manufacturing unit, or service
            business, eBizz provides solutions to help you manage your
            operations from one platform.
          </p>

          <div className="products-hero-actions">
            <Link to="/contact" className="products-primary-btn">
              Request a Demo
              <ArrowRight size={17} />
            </Link>

            <a href="#product-categories" className="products-outline-btn">
              Explore Products
            </a>
          </div>

          <div className="products-hero-note">
            <span>
              <ShieldCheck size={15} />
              Integrated business solutions
            </span>
          </div>
        </div>

        <div className="products-hero-visual">
          <img
            src="/images/products/general-trading-hero.png"
            alt="Warehouse manager using a tablet to manage inventory"
            className="products-hero-image"
          />

          <div className="products-hero-image-shade" />

          <div className="products-hero-image-label">
            <span className="products-image-label-icon">
              <Boxes size={21} />
            </span>
            <span>
              <strong>Smarter Business Operations</strong>
              <small>Connected business management</small>
            </span>
          </div>
        </div>
      </div>

      <div className="products-gold-wave products-gold-wave-one" />
      <div className="products-gold-wave products-gold-wave-two" />
    </section>
  );
}

function ProductsBenefits() {
  return (
    <section className="products-benefits">
      <div className="products-container products-benefits-grid">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;

          return (
            <div className="products-benefit" key={benefit.title}>
              <div className="products-benefit-icon">
                <Icon size={33} strokeWidth={1.6} />
              </div>

              <div className="products-benefit-copy">
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>

              {index !== benefits.length - 1 && (
                <span className="products-benefit-divider" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ProductCard({ product }) {
  const Icon = product.icon;

  return (
    <article className="product-card">
      <Link
        to={product.path}
        className="product-card-image-wrap"
        aria-label={`Explore ${product.title}`}
      >
        <img
          src={product.image}
          alt={product.alt}
          className="product-card-image"
          loading="lazy"
        />

        <span className="product-card-icon">
          <Icon size={23} strokeWidth={1.8} />
        </span>
      </Link>

      <div className="product-card-content">
        <h3>{product.title}</h3>

        <p>{product.description}</p>

        <div className="product-card-tags">
          {product.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <Link to={product.path} className="product-card-link">
          Explore Solution
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}

function ProductsCategories() {
  return (
    <section
      className="products-categories"
      id="product-categories"
    >
      <div className="products-container">
        <div className="products-section-heading">
          <div className="products-section-eyebrow">
            <span />
            OUR SOFTWARE PRODUCTS
            <span />
          </div>

          <h2>
            Business Software for Every
            <span> Business Need</span>
          </h2>

          <p>
            Explore our range of business management solutions designed for
            different industries and operational requirements.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.number} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductsCTA() {
  return (
    <section className="products-cta">
      <div className="products-container products-cta-inner">
        <div className="products-cta-heading">
          <h2>
            Ready to Digitize
            <span>Your Business?</span>
          </h2>
        </div>

        <div className="products-cta-content">
          <p>
            Get a personalised demo and see how eBizz can help you manage
            and grow your business efficiently.
          </p>

          <Link to="/contact" className="products-primary-btn">
            Request a Demo
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="products-cta-visual">
          <div className="products-cta-screen">
            <div className="products-screen-top">
              <span />
              <span />
              <span />
            </div>

            <div className="products-screen-content">
              <div className="products-screen-sidebar" />
              <div className="products-screen-dashboard">
                <div />
                <div />
                <div />
                <div className="products-screen-chart" />
              </div>
            </div>
          </div>

          <div className="products-cta-cup">
            <span>eBizz</span>
            <small>Software</small>
          </div>
        </div>
      </div>

      <div className="products-cta-gold-line" />
    </section>
  );
}

function Products() {
  return (
    <main className="products-page">
      <ProductsHero />
      <ProductsBenefits />
      <ProductsCategories />
      <ProductsCTA />
    </main>
  );
}

export default Products;
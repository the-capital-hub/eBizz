
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ChevronDown,
  ArrowUpRight,
  Menu,
  X,
  UserRound,
  Boxes,
  Factory,
  ShoppingBag,
  BriefcaseBusiness,
  Users,
  Calculator,
  Globe,
  Building2,
  BookOpen,
  FileText,
  MessageCircle,
} from "lucide-react";

import "./Navbar.css";

const productItems = [
  {
    icon: Boxes,
    title: "General Trading ERP",
    description: "Manage sales, purchases and inventory.",
    path: "/products/general-trading-erp",
  },
  {
    icon: Factory,
    title: "Manufacturing ERP",
    description: "Simplify production and operations.",
    path: "/products/manufacturing-erp",
  },
  {
    icon: ShoppingBag,
    title: "Retail POS Billing",
    description: "Smart billing for retail businesses.",
    path: "/products/retail-pos",
  },
  {
    icon: BriefcaseBusiness,
    title: "Project Services ERP",
    description: "Manage projects and service workflows.",
    path: "/products/project-services-erp",
  },
  {
    icon: Users,
    title: "CRM Software",
    description: "Build stronger customer relationships.",
    path: "/products/crm",
  },
  {
    icon: Calculator,
    title: "Accounting & Inventory",
    description: "Control finances and stock efficiently.",
    path: "/products/accounting-inventory",
  },
  {
    icon: Globe,
    title: "eCommerce Solutions",
    description: "Take your business online.",
    path: "/products/ecommerce",
  },
];

const solutionItems = [
  {
    icon: Building2,
    title: "Trading & Distribution",
    path: "/industries/general-trading",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    path: "/industries/manufacturing",
  },
  {
    icon: ShoppingBag,
    title: "Retail & POS",
    path: "/industries/retail",
  },
  {
    icon: BriefcaseBusiness,
    title: "Services & Projects",
    path: "/industries/services",
  },
];

const resourceItems = [
  {
    icon: BookOpen,
    title: "Blog & Insights",
    path: "/blog",
  },
  {
    icon: FileText,
    title: "FAQs",
    path: "/faq",
  },
  {
    icon: MessageCircle,
    title: "Client Success Stories",
    path: "/success-stories",
  },
];

const MegaMenu = ({ title, items, type }) => {
  return (
    <div className={`mega-menu mega-menu-${type}`}>
      <div className="mega-menu-header">
        <span className="mega-eyebrow">EXPLORE EBIZZ</span>
        <h3>{title}</h3>
        <p>
          Discover integrated solutions designed to simplify
          your business operations.
        </p>
      </div>

      <div className="mega-menu-grid">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              to={item.path}
              className="mega-menu-item"
              key={item.title}
            >
              <span className="mega-icon">
                <Icon size={21} strokeWidth={1.8} />
              </span>

              <span className="mega-item-content">
                <strong>{item.title}</strong>
                {item.description && (
                  <small>{item.description}</small>
                )}
              </span>

              <ArrowUpRight
                className="mega-arrow"
                size={17}
              />
            </Link>
          );
        })}
      </div>

      <div className="mega-menu-footer">
        <span>Smart Business. Connected Technology.</span>
        <Link to="/contact">
          Talk to our experts
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  const toggleMenu = (menu) => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  return (
    <header className="site-header">
      <div className="navbar-container">

        {/* LOGO */}
        <Link
          to="/"
          className="navbar-brand"
          onClick={closeMenus}
        >
          <img
            src="/images/logo1.png"
            alt="eBizz Software"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="desktop-navigation">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            About
          </NavLink>

          {/* PRODUCTS */}
          <div
            className={`nav-dropdown ${
              activeMenu === "products" ? "menu-open" : ""
            }`}
            onMouseEnter={() => setActiveMenu("products")}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              className={`nav-link dropdown-trigger ${
                activeMenu === "products" ? "active" : ""
              }`}
              onClick={() => toggleMenu("products")}
              aria-expanded={activeMenu === "products"}
            >
              Products
              <ChevronDown size={16} />
            </button>

            {activeMenu === "products" && (
              <MegaMenu
                title="Our Software Products"
                items={productItems}
                type="products"
              />
            )}
          </div>

          {/* SOLUTIONS */}
          <div
            className={`nav-dropdown ${
              activeMenu === "solutions" ? "menu-open" : ""
            }`}
            onMouseEnter={() => setActiveMenu("solutions")}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              className={`nav-link dropdown-trigger ${
                activeMenu === "solutions" ? "active" : ""
              }`}
              onClick={() => toggleMenu("solutions")}
              aria-expanded={activeMenu === "solutions"}
            >
              Solutions
              <ChevronDown size={16} />
            </button>

            {activeMenu === "solutions" && (
              <MegaMenu
                title="Solutions By Industry"
                items={solutionItems}
                type="solutions"
              />
            )}
          </div>

          {/* RESOURCES */}
          <div
            className={`nav-dropdown ${
              activeMenu === "resources" ? "menu-open" : ""
            }`}
            onMouseEnter={() => setActiveMenu("resources")}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              className={`nav-link dropdown-trigger ${
                activeMenu === "resources" ? "active" : ""
              }`}
              onClick={() => toggleMenu("resources")}
              aria-expanded={activeMenu === "resources"}
            >
              Resources
              <ChevronDown size={16} />
            </button>

            {activeMenu === "resources" && (
              <MegaMenu
                title="Explore Resources"
                items={resourceItems}
                type="resources"
              />
            )}
          </div>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="navbar-actions">
          <Link to="/login" className="login-button">
            <UserRound size={18} />
            <span>Login</span>
          </Link>

          <Link to="/contact" className="demo-button">
            Book Demo
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}
      <div className={`mobile-navigation ${
        mobileOpen ? "mobile-navigation-open" : ""
      }`}>

        <NavLink to="/" end onClick={closeMenus}>
          Home
        </NavLink>

        <NavLink to="/about" onClick={closeMenus}>
          About Us
        </NavLink>

        <div className="mobile-nav-group">
          <button onClick={() => toggleMenu("mobile-products")}>
            Products
            <ChevronDown size={18} />
          </button>

          {activeMenu === "mobile-products" && (
            <div className="mobile-submenu">
              {productItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  onClick={closeMenus}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="mobile-nav-group">
          <button onClick={() => toggleMenu("mobile-solutions")}>
            Solutions
            <ChevronDown size={18} />
          </button>

          {activeMenu === "mobile-solutions" && (
            <div className="mobile-submenu">
              {solutionItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  onClick={closeMenus}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="mobile-nav-group">
          <button onClick={() => toggleMenu("mobile-resources")}>
            Resources
            <ChevronDown size={18} />
          </button>

          {activeMenu === "mobile-resources" && (
            <div className="mobile-submenu">
              {resourceItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  onClick={closeMenus}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          )}
        </div>

        <NavLink to="/contact" onClick={closeMenus}>
          Contact
        </NavLink>

        <div className="mobile-actions">
          <Link to="/login" onClick={closeMenus}>
            <UserRound size={18} />
            Login
          </Link>

          <Link
            to="/contact"
            className="demo-button"
            onClick={closeMenus}
          >
            Book Demo
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>

      {activeMenu &&
        !activeMenu.startsWith("mobile-") && (
          <button
            className="mega-backdrop"
            aria-label="Close navigation menu"
            onClick={() => setActiveMenu(null)}
          />
        )}
    </header>
  );
};

export default Navbar;

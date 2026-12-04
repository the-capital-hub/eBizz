import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Layers3,
  Mail,
  Megaphone,
  Search,
  ShoppingCart,
  Users,
} from "lucide-react";
import "./Blog.css";

const articles = [
  {
    id: 1,
    category: "ERP",
    title: "What Is ERP Software and How Does It Help Businesses?",
    excerpt: "Understand how an integrated ERP platform can bring business operations together and support more organised processes.",
    image: "/images/blog/erp-benefits.webp",
    readTime: "5 min read",
  },
  {
    id: 2,
    category: "CRM",
    title: "ERP vs CRM: Understanding the Difference",
    excerpt: "Explore the different roles of ERP and CRM software and how each solution supports business management.",
    image: "/images/blog/erp-vs-crm.webp",
    readTime: "6 min read",
  },
  {
    id: 3,
    category: "Industry Insights",
    title: "How to Manage Multiple Business Branches Efficiently",
    excerpt: "Learn why centralised information and branch wise visibility matter as business operations expand.",
    image: "/images/blog/multi-branch.webp",
    readTime: "6 min read",
  },
  {
    id: 4,
    category: "ERP",
    title: "Top Benefits of ERP Software for Trading Businesses",
    excerpt: "Discover how connected purchasing, sales, inventory and accounting processes can simplify trading operations.",
    image: "/images/blog/trading-erp.webp",
    readTime: "5 min read",
  },
  {
    id: 5,
    category: "POS",
    title: "Why Every Retail Business Needs POS Billing Software",
    excerpt: "Explore how POS billing tools help retail businesses manage transactions, stock and sales information.",
    image: "/images/blog/retail-pos.webp",
    readTime: "5 min read",
  },
  {
    id: 6,
    category: "eCommerce",
    title: "How eCommerce Integration Helps Traditional Businesses Grow",
    excerpt: "Understand how online catalogues, order management and inventory capabilities support digital selling.",
    image: "/images/blog/ecommerce-growth.webp",
    readTime: "6 min read",
  },
  {
    id: 7,
    category: "Industry Insights",
    title: "Importance of Inventory Management for Growing Businesses",
    excerpt: "A practical look at stock monitoring, warehouse organisation and inventory visibility.",
    image: "/images/blog/inventory-management.webp",
    readTime: "5 min read",
  },
  {
    id: 8,
    category: "ERP",
    title: "How Manufacturing ERP Improves Production Management",
    excerpt: "Explore how production planning, material tracking and inventory management work together.",
    image: "/images/blog/manufacturing-erp.webp",
    readTime: "7 min read",
  },
  {
    id: 9,
    category: "ERP",
    title: "How GST Accounting Software Simplifies Business Operations",
    excerpt: "Learn how connected accounting tools can help organise invoices, transactions and financial records.",
    image: "/images/blog/gst-accounting.webp",
    readTime: "5 min read",
  },
  {
    id: 10,
    category: "ERP",
    title: "Benefits of Automating Purchase and Sales Processes",
    excerpt: "See how structured purchase and sales workflows can reduce disconnected manual processes.",
    image: "/images/blog/purchase-sales.webp",
    readTime: "6 min read",
  },
];

const categories = [
  { name: "All Articles", icon: Layers3 },
  { name: "ERP", icon: BarChart3 },
  { name: "POS", icon: ShoppingCart },
  { name: "CRM", icon: Users },
  { name: "eCommerce", icon: ShoppingCart },
  { name: "Industry Insights", icon: Megaphone },
];

const popularArticles = [
  articles[4],
  articles[7],
  articles[5],
];

function ArticleMeta({ readTime }) {
  return (
    <div className="blog-meta">
      <span><BookOpen size={14} /> Business Insights</span>
      <span><Clock3 size={14} /> {readTime}</span>
    </div>
  );
}

function FeaturedArticle() {
  return (
    <article className="blog-featured">
      <div className="blog-featured-image">
        <img src="/images/blog/featured-erp.webp" alt="ERP business management dashboard on a laptop" />
        <span className="blog-tag">FEATURED</span>
      </div>
      <div className="blog-featured-copy">
        <span className="blog-category-label">ERP & BUSINESS MANAGEMENT</span>
        <h3>What Is ERP Software and How Does It Help Businesses?</h3>
        <p>Explore how integrated business software can connect everyday operations, organise information and support better business decisions.</p>
        <ArticleMeta readTime="5 min read" />
        <a className="blog-read-button" href="/contact">Explore eBizz ERP <ArrowRight size={16} /></a>
      </div>
    </article>
  );
}

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All Articles");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filteredArticles = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return articles.filter(article => {
      const categoryMatch = activeCategory === "All Articles" || article.category === activeCategory;
      const searchMatch = !query || `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(query);
      return categoryMatch && searchMatch;
    });
  }, [activeCategory, searchTerm]);

  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / pageSize));
  const visibleArticles = filteredArticles.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const selectCategory = category => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  const handleSearch = event => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
  };

  const handleSubscribe = event => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <div className="blog-hero-image" />
        <div className="blog-hero-overlay" />
        <div className="blog-container blog-hero-content">
          <div className="blog-eyebrow"><span /> OUR BLOG</div>
          <h1>Blog & <em>Insights</em></h1>
          <p>Explore articles, guides, and practical insights to understand how technology can improve business operations.</p>
          <label className="blog-search">
            <input
              type="search"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search articles, insights, topics..."
              aria-label="Search blog articles"
            />
            <span><Search size={20} /></span>
          </label>
        </div>
        <div className="blog-hero-wave" />
      </section>

      <section className="blog-container blog-feature-area">
        <div className="blog-feature-main">
          <div className="blog-section-heading"><span /> Featured Article</div>
          <FeaturedArticle />
        </div>
        <aside className="blog-popular">
          <div className="blog-section-heading"><span /> Popular Topics</div>
          {popularArticles.map(article => (
            <a className="blog-popular-item" href="/contact" key={article.id}>
              <img src={article.image} alt="" />
              <div>
                <b>{article.title}</b>
                <ArticleMeta readTime={article.readTime} />
              </div>
            </a>
          ))}
        </aside>
      </section>

      <section className="blog-container blog-listing">
        <div className="blog-category-row" aria-label="Filter articles by category">
          {categories.map(({ name, icon: Icon }) => (
            <button
              className={activeCategory === name ? "active" : ""}
              type="button"
              key={name}
              onClick={() => selectCategory(name)}
            >
              <Icon size={15} /> {name}
            </button>
          ))}
        </div>

        <div className="blog-results-heading">
          <div><span className="blog-eyebrow-dark">EXPLORE OUR RESOURCES</span><h2>Latest Articles</h2></div>
          <span>{filteredArticles.length} articles</span>
        </div>

        {visibleArticles.length ? (
          <div className="blog-card-grid">
            {visibleArticles.map(article => (
              <article className="blog-card" key={article.id}>
                <a className="blog-card-image" href="/contact" aria-label={`Read ${article.title}`}>
                  <img src={article.image} alt="" />
                  <span>{article.category}</span>
                </a>
                <div className="blog-card-content">
                  <ArticleMeta readTime={article.readTime} />
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <a className="blog-read-link" href="/contact">Read More <ArrowRight size={15} /></a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="blog-empty">
            <Search size={30} />
            <h3>No articles found</h3>
            <p>Try another search term or choose a different category.</p>
            <button type="button" onClick={() => { setSearchTerm(""); selectCategory("All Articles"); }}>Clear Filters</button>
          </div>
        )}

        {totalPages > 1 && (
          <nav className="blog-pagination" aria-label="Blog pagination">
            <button type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setCurrentPage(page => page - 1)}><ChevronLeft size={19} /></button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(page => (
              <button type="button" className={currentPage === page ? "active" : ""} key={page} onClick={() => setCurrentPage(page)}>{page}</button>
            ))}
            <button type="button" aria-label="Next page" disabled={currentPage === totalPages} onClick={() => setCurrentPage(page => page + 1)}><ChevronRight size={19} /></button>
          </nav>
        )}
      </section>

      <section className="blog-container blog-newsletter-section">
        <div className="blog-newsletter">
          <div className="blog-newsletter-icon"><Mail size={39} /></div>
          <div className="blog-newsletter-copy">
            <span>THE eBIZZ NEWSLETTER</span>
            <h2>Stay Updated with eBizz Insights</h2>
            <p>Explore practical business insights, software guides and technology resources.</p>
          </div>
          <form className="blog-newsletter-form" onSubmit={handleSubscribe}>
            <label>
              <Mail size={17} />
              <input type="email" required value={email} onChange={event => setEmail(event.target.value)} placeholder="Enter your email address" aria-label="Email address" />
            </label>
            <button type="submit">Subscribe <ArrowRight size={16} /></button>
            {subscribed && <small className="blog-subscribe-success">Thanks for your interest. Newsletter signup needs to be connected to your email service.</small>}
          </form>
        </div>
      </section>
    </main>
  );
}

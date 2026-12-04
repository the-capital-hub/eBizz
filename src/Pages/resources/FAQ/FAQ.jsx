import React, { useMemo, useState } from "react";
import { Search, ShieldCheck, Settings, Headset, Layers, Laptop, FileText, SlidersHorizontal, ShoppingCart, ChevronRight, Plus, Minus, MessageCircle, ArrowRight } from "lucide-react";
import "./FAQ.css";

const faqItems = [
  { id: 1, category: "General Questions", question: "What is eBizz Software?", answer: "eBizz Software provides business management solutions, including ERP, CRM, accounting, inventory management, POS billing, manufacturing, and eCommerce software." },
  { id: 2, category: "Industries & Branches", question: "What industries does eBizz support?", answer: "eBizz supports general trading, manufacturing, retail, restaurants, cafes, wholesale, distribution, and service-based businesses." },
  { id: 3, category: "Industries & Branches", question: "Can I manage multiple branches using eBizz?", answer: "Yes. The software offers multi-branch and multi-location management capabilities for supported modules." },
  { id: 4, category: "GST & Compliance", question: "Does eBizz provide GST billing?", answer: "Yes. GST accounting and billing features are available in relevant software solutions." },
  { id: 5, category: "GST & Compliance", question: "Does eBizz support e-Invoicing and e-Way Bills?", answer: "Yes. Relevant ERP modules support e-Invoicing and e-Way Bill functionality." },
  { id: 6, category: "Customization & Demo", question: "Can the software be customized?", answer: "Customization options can be discussed according to your business requirements and selected package." },
  { id: 7, category: "Customization & Demo", question: "Does eBizz provide software demonstrations?", answer: "Yes. You can contact the team to schedule a product demonstration." },
  { id: 8, category: "Implementation & Support", question: "Does eBizz provide implementation support?", answer: "Contact the team to discuss software implementation, onboarding, and support requirements." },
  { id: 9, category: "eCommerce & Integration", question: "Can I integrate inventory with my eCommerce website?", answer: "The eCommerce solution includes backend inventory capabilities. Specific integration requirements can be discussed with the team." },
  { id: 10, category: "eCommerce & Integration", question: "How can I purchase eBizz software?", answer: "You can contact the sales team, explain your business requirements, request a demonstration, and select a suitable package." }
];

const topics = [
  { name: "General Questions", icon: Layers },
  { name: "Industries & Branches", icon: Laptop },
  { name: "GST & Compliance", icon: FileText },
  { name: "Customization & Demo", icon: SlidersHorizontal },
  { name: "Implementation & Support", icon: Headset },
  { name: "eCommerce & Integration", icon: ShoppingCart }
];

const highlights = [
  { title: "Product Information", sub: "Features, modules and benefits", icon: ShieldCheck },
  { title: "Implementation", sub: "Setup, training and Go Live", icon: Settings },
  { title: "Support & Maintenance", sub: "Help, updates and resolution", icon: Headset },
  { title: "Billing & Compliance", sub: "GST, e-Invoicing and more", icon: Layers }
];

export default function FAQ() {
  const [activeTopic, setActiveTopic] = useState("General Questions");
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState(1);

  const visibleItems = useMemo(() => {
    const term = search.trim().toLowerCase();
    return faqItems.filter(item => {
      const topicMatch = term || activeTopic === "All Questions" || item.category === activeTopic;
      const searchMatch = !term || `${item.question} ${item.answer} ${item.category}`.toLowerCase().includes(term);
      return topicMatch && searchMatch;
    });
  }, [activeTopic, search]);

  const selectTopic = topic => {
    setActiveTopic(topic);
    setSearch("");
    setOpenId(faqItems.find(item => item.category === topic)?.id ?? null);
  };

  return (
    <main className="eb-faq">
      <section className="eb-faq-hero">
        <div className="eb-faq-hero-glow" />
        <div className="eb-faq-container eb-faq-hero-inner">
          <div className="eb-faq-hero-copy">
            <div className="eb-faq-eyebrow"><span /> HELP CENTRE</div>
            <h1>Frequently Asked <em>Questions</em></h1>
            <p>Find quick answers to common questions about eBizz Software, our products, services and implementation.</p>
            <label className="eb-faq-search">
              <Search size={21} />
              <input value={search} onChange={event => { setSearch(event.target.value); setActiveTopic("All Questions"); setOpenId(null); }} placeholder="Search your question here..." aria-label="Search frequently asked questions" />
              {search && <button type="button" onClick={() => setSearch("")}>Clear</button>}
            </label>
          </div>
          <div className="eb-faq-hero-visual">
            <img src="/images/faq/faq-hero.webp" alt="Laptop displaying a business management dashboard" />
          </div>
        </div>
        <div className="eb-faq-hero-wave" />
      </section>

      <section className="eb-faq-highlights">
        <div className="eb-faq-container eb-faq-highlight-grid">
          {highlights.map(({ title, sub, icon: Icon }) => <div className="eb-faq-highlight" key={title}>
            <span className="eb-faq-highlight-icon"><Icon size={31} strokeWidth={1.8} /></span>
            <span><strong>{title}</strong><small>{sub}</small></span>
          </div>)}
        </div>
      </section>

      <section className="eb-faq-main eb-faq-container">
        <aside className="eb-faq-sidebar">
          <div className="eb-faq-section-mark" />
          <h2>Browse by Topic</h2>
          <div className="eb-faq-topic-list">
            {topics.map(({ name, icon: Icon }) => <button type="button" key={name} className={`eb-faq-topic ${activeTopic === name ? "is-active" : ""}`} onClick={() => selectTopic(name)}>
              <Icon size={22} strokeWidth={1.8} /><span>{name}</span><ChevronRight size={18} />
            </button>)}
            <button type="button" className={`eb-faq-topic eb-faq-all ${activeTopic === "All Questions" ? "is-active" : ""}`} onClick={() => selectTopic("All Questions")}>
              <Layers size={22} /><span>All Questions</span><ChevronRight size={18} />
            </button>
          </div>
          <div className="eb-faq-agent"><img src="/images/faq/faq-support.webp" alt="eBizz customer support representative" /></div>
        </aside>

        <div className="eb-faq-content">
          <div className="eb-faq-section-mark" />
          <div className="eb-faq-content-heading">
            <div><span className="eb-faq-kicker">FAQs</span><h2>Your Questions, <em>Answered</em></h2><p>Explore the most common questions about eBizz Software.</p></div>
            <span className="eb-faq-count">{String(visibleItems.length).padStart(2, "0")} QUESTIONS</span>
          </div>
          <div className="eb-faq-accordion">
            {visibleItems.length ? visibleItems.map(item => {
              const isOpen = openId === item.id;
              return <article className={`eb-faq-item ${isOpen ? "is-open" : ""}`} key={item.id}>
                <button type="button" className="eb-faq-question" aria-expanded={isOpen} onClick={() => setOpenId(isOpen ? null : item.id)}>
                  <span>{item.question}</span><span className="eb-faq-toggle">{isOpen ? <Minus size={17} /> : <Plus size={17} />}</span>
                </button>
                {isOpen && <div className="eb-faq-answer"><p>{item.answer}</p></div>}
              </article>;
            }) : <div className="eb-faq-empty"><Search size={28} /><strong>No matching questions found</strong><p>Try another keyword or browse all questions.</p><button type="button" onClick={() => { setSearch(""); setActiveTopic("All Questions"); }}>Show all questions</button></div>}
          </div>
        </div>
      </section>

      <section className="eb-faq-contact eb-faq-container">
        <div className="eb-faq-contact-icon"><MessageCircle size={48} strokeWidth={1.6} /></div>
        <div className="eb-faq-contact-copy"><h2>Still Have <em>Questions?</em></h2><p>Our team is here to help you with the right information and guidance for your business.</p></div>
        <a className="eb-faq-contact-button" href="/contact">Contact Our Team <ArrowRight size={19} /></a>
        <div className="eb-faq-contact-orbit" />
      </section>
    </main>
  );
}

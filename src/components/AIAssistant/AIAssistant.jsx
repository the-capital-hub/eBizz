
import { useState } from "react";
import {
  Bot,
  X,
  Sparkles,
  ArrowUpRight,
  MessageCircle,
  Package,
  CreditCard,
  CalendarDays,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./AIAssistant.css";

const suggestions = [
  {
    icon: Package,
    label: "Explore ERP Software",
    path: "/products",
  },
  {
    icon: MessageCircle,
    label: "Know about CRM",
    path: "/products/crm",
  },
  {
    icon: CreditCard,
    label: "View Pricing",
    path: "/pricing",
  },
  {
    icon: CalendarDays,
    label: "Book a Demo",
    path: "/contact",
  },
];

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="ai-assistant-wrapper">

      {/* AI CHAT WINDOW */}
      <div className={`ai-chat-window ${isOpen ? "ai-chat-open" : ""}`}>

        {/* HEADER */}
        <div className="ai-chat-header">

          <div className="ai-header-info">
            <div className="ai-avatar">
              <Bot size={24} />
              <span className="ai-online-dot"></span>
            </div>

            <div>
              <h3>eBizz AI Assistant</h3>
              <p>
                <span></span>
                Your business assistant
              </p>
            </div>
          </div>

          <button
            className="ai-close-button"
            onClick={() => setIsOpen(false)}
            aria-label="Close AI assistant"
          >
            <X size={21} />
          </button>

        </div>

        {/* CHAT BODY */}
        <div className="ai-chat-body">

          <div className="ai-welcome-icon">
            <Sparkles size={28} />
          </div>

          <span className="ai-welcome-label">
            SMART BUSINESS ASSISTANT
          </span>

          <h4>
            Hello! How can I help you today?
          </h4>

          <p className="ai-welcome-description">
            I'm here to help you explore eBizz software,
            discover business solutions and find the
            right tools for your business.
          </p>

          <div className="ai-suggestions">

            <span className="ai-suggestion-heading">
              EXPLORE YOUR OPTIONS
            </span>

            {suggestions.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  to={item.path}
                  key={item.label}
                  className="ai-suggestion"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="ai-suggestion-icon">
                    <Icon size={18} />
                  </span>

                  <span>{item.label}</span>

                  <ArrowUpRight size={17} />
                </Link>
              );
            })}

          </div>

        </div>

        {/* FOOTER */}
        <div className="ai-chat-footer">
          <Sparkles size={15} />
          <span>AI chat integration coming soon</span>
        </div>

      </div>

      {/* FLOATING BUTTON */}
      <button
        className={`ai-floating-button ${isOpen ? "ai-button-active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={isOpen}
      >

        <span className="ai-button-glow"></span>

        {isOpen ? (
          <X size={27} />
        ) : (
          <>
            <Bot size={27} />
            <span className="ai-button-sparkle">
              <Sparkles size={13} />
            </span>
          </>
        )}

      </button>

      {!isOpen && (
        <span className="ai-floating-tooltip">
          Ask eBizz AI
        </span>
      )}

    </div>
  );
};

export default AIAssistant;

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  ArrowRight,
  ShoppingBag,
  Check,
  RotateCcw,
} from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { formatPKR } from "../utils/formatPrice";

const QUICK_REPLIES = [
  "Free delivery rule?",
  "Payment methods?",
  "Under Rs. 3,500",
  "7-day return policy?",
];

const INITIAL_MESSAGE = {
  id: "welcome",
  sender: "bot",
  text: "Assalam-o-Alaikum! I'm your MyStore assistant. Ask me about delivery, COD, or type a product/category (e.g. shoes, headphones, cosmetics) to find it fast.",
};

function createMsgId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function getBotReply(query) {
  const q = query.trim().toLowerCase();

  if (/\b(delivery|shipping|free|rs\.?\s*5,?000)\b/.test(q)) {
    return {
      text: "We deliver nationwide across Pakistan! Orders above Rs. 5,000 get FREE delivery. Below that, standard delivery is Rs. 250.",
    };
  }

  if (/\b(payment|cod|cash|jazzcash|easypaisa|bank|ibft)\b/.test(q)) {
    return {
      text: "You can pay via Cash on Delivery (COD), JazzCash / Easypaisa, or direct Bank Transfer (IBFT) at checkout.",
    };
  }

  if (/\b(return|refund|exchange|warranty|7-day)\b/.test(q)) {
    return {
      text: "All verified stores offer an easy 7-day return & exchange policy for unused items with original packaging.",
    };
  }

  if (/\b(3,500|3500|budget|cheap|under)\b/.test(q)) {
    const budgetItems = products.filter((p) => p.price <= 3500).slice(0, 3);
    if (budgetItems.length > 0) {
      return {
        text: "Here are some popular picks under Rs. 3,500:",
        items: budgetItems,
      };
    }
    return {
      text: "Right now most featured items are above Rs. 3,500. Use the 'Under Rs. 3,500' filter on the home page to check all deals!",
    };
  }

  if (/\b(sale|discount|deal|offer)\b/.test(q)) {
    const saleItems = products
      .filter(
        (p) =>
          (typeof p.originalPrice === "number" && p.originalPrice > p.price) ||
          Boolean(p.badge)
      )
      .slice(0, 3);
    if (saleItems.length > 0) {
      return {
        text: "Current deals & badged picks from our stores:",
        items: saleItems,
      };
    }
  }

  const tokens = q.split(/\s+/).filter(Boolean);
  const matches = products
    .filter((p) => {
      const haystack = `${p.name} ${p.category} ${p.vendor || ""}`.toLowerCase();
      return tokens.some((token) => haystack.includes(token));
    })
    .slice(0, 3);

  if (matches.length > 0) {
    return {
      text: `I found ${matches.length} matching ${
        matches.length === 1 ? "item" : "items"
      } for "${query.trim()}":`,
      items: matches,
    };
  }

  return {
    text: "I couldn't find an exact match for that. Try asking about 'delivery', 'COD', 'returns', 'sale', or search a category like 'Shoes', 'Clothing', 'Electronics', or 'Cosmetics'.",
  };
}

export default function StoreChatbot() {
  const { addToCart } = useCart();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [addedIds, setAddedIds] = useState({});
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);

  const endRef = useRef(null);
  const replyTimerRef = useRef(null);
  const addTimersRef = useRef({});

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
      Object.values(addTimersRef.current).forEach((t) => clearTimeout(t));
    };
  }, []);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg = { id: createMsgId(), sender: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    replyTimerRef.current = setTimeout(() => {
      const reply = getBotReply(trimmed);
      const botMsg = {
        id: createMsgId(),
        sender: "bot",
        text: reply.text,
        items: reply.items,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 320);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setIsTyping(false);
    setMessages([INITIAL_MESSAGE]);
  };

  const handleQuickAdd = (product) => {
    if (product.inStock === false) return;
    addToCart(product);

    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    if (addTimersRef.current[product.id]) {
      clearTimeout(addTimersRef.current[product.id]);
    }
    addTimersRef.current[product.id] = setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1200);
  };

  return (
    <div className="chatbot-root">
      {isOpen && (
        <section className="chatbot-window" aria-label="MyStore Shopping Assistant">
          <header className="chatbot-header">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className="chatbot-avatar">
                <Sparkles size={16} />
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>MyStore Assistant</div>
                <div style={{ fontSize: 11, opacity: 0.8 }}>Online • Instant help</div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <button
                type="button"
                onClick={handleReset}
                className="chatbot-close"
                aria-label="Reset chat"
                title="Reset chat"
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="chatbot-close"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>
          </header>

          <div className="chatbot-body">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-msg-row ${msg.sender === "user" ? "is-user" : "is-bot"}`}
              >
                <div className="chat-bubble">
                  <p>{msg.text}</p>

                  {msg.items && msg.items.length > 0 && (
                    <div className="chat-product-list">
                      {msg.items.map((item) => {
                        const isAdded = Boolean(addedIds[item.id]);
                        const soldOut = item.inStock === false;
                        return (
                          <div key={item.id} className="chat-product-card">
                            <Link
                              to={`/product/${item.id}`}
                              onClick={() => setIsOpen(false)}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                flex: 1,
                                minWidth: 0,
                                color: "inherit",
                              }}
                            >
                              <img src={item.image} alt={item.name} />
                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div className="chat-product-name">{item.name}</div>
                                <div className="chat-product-price">
                                  {formatPKR(item.price)}
                                </div>
                              </div>
                            </Link>

                            <button
                              type="button"
                              disabled={soldOut}
                              onClick={() => handleQuickAdd(item)}
                              aria-label={`Add ${item.name} to cart`}
                              title={soldOut ? "Sold out" : "Add to cart"}
                              style={{
                                width: 30,
                                height: 30,
                                borderRadius: 8,
                                border: "none",
                                background: isAdded ? "#059669" : "#111827",
                                color: "#ffffff",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: soldOut ? "not-allowed" : "pointer",
                                flexShrink: 0,
                              }}
                            >
                              {isAdded ? <Check size={14} /> : <ShoppingBag size={14} />}
                            </button>

                            <Link
                              to={`/product/${item.id}`}
                              onClick={() => setIsOpen(false)}
                              aria-label={`View ${item.name}`}
                              style={{ color: "#4b5563", display: "inline-flex" }}
                            >
                              <ArrowRight size={14} />
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chat-msg-row is-bot">
                <div className="chat-bubble" style={{ color: "#6b7280" }}>
                  Typing...
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          <div className="chatbot-quick-replies">
            {QUICK_REPLIES.map((chip) => (
              <button
                key={chip}
                type="button"
                disabled={isTyping}
                onClick={() => sendMessage(chip)}
                className="chatbot-chip"
              >
                {chip}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="chatbot-form">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about delivery or search products..."
              className="chatbot-input"
            />
            <button
              type="submit"
              disabled={isTyping || !input.trim()}
              className="chatbot-send-btn"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="chatbot-fab"
        aria-label={isOpen ? "Close shopping assistant" : "Open shopping assistant"}
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
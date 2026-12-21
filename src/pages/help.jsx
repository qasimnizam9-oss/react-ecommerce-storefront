import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  Search,
  Heart,
  ShoppingBag,
  CreditCard,
  PackageX,
  Clock,
  CheckCircle2,
  Send,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
  Camera,
  Ticket,
  Trash2,
} from "lucide-react";
import { formatPKR } from "../utils/formatPrice";
import CityEtaEstimator from "../components/CityEtaEstimator";

const TICKETS_KEY = "mystore_support_tickets";

const ORDER_STEPS = [
  {
    step: "01",
    title: "Discover & Filter",
    icon: Search,
    desc: "Use category pills or press / to search clothing, footwear, electronics, and cosmetics across verified local sellers.",
  },
  {
    step: "02",
    title: "Plan in Smart Wishlist",
    icon: Heart,
    desc: "Save favorites, tag Must Buy or Gift Idea, toggle price-drop alerts, and track how close you are to Free Delivery.",
  },
  {
    step: "03",
    title: "Review Cart & Delivery",
    icon: ShoppingBag,
    desc: `Open the cart drawer to adjust quantities. Orders of ${formatPKR(5000)} or more unlock Free Delivery; otherwise flat ${formatPKR(250)} applies.`,
  },
  {
    step: "04",
    title: "Pay & Track",
    icon: CreditCard,
    desc: "Complete Checkout using Cash on Delivery (COD), Mobile Wallets (JazzCash / Easypaisa), or Bank Transfer (IBFT).",
  },
];

const FAQS = [
  {
    q: "What if an item is missing from my parcel?",
    a: "First check all inner pouches and outer shipping sleeves. If an item is still missing, submit the form below with your Order ID within 7 days of delivery. We verify with the seller/courier and ship the missing item or refund its PKR value.",
  },
  {
    q: "How do I qualify for Free Delivery?",
    a: `Any cart subtotal of ${formatPKR(5000)} or above qualifies for Free Delivery nationwide. Orders below ${formatPKR(5000)} have a flat ${formatPKR(250)} delivery fee.`,
  },
  {
    q: "Can I return or exchange a damaged or wrong product?",
    a: "Yes—within 7 days of delivery, provided the item is unused, in original packaging, and includes tags/accessories. Attach clear unboxing photos in your support ticket.",
  },
  {
    q: "How fast will the support team reply?",
    a: "Our support team responds to every ticket within 24 hours (Mon–Sat, 10 AM – 9 PM PKT).",
  },
];

function loadTickets() {
  try {
    const raw = localStorage.getItem(TICKETS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function Help() {
  const [openFaq, setOpenFaq] = useState(0);
  const [tickets, setTickets] = useState(loadTickets);
  const [form, setForm] = useState({
    name: "",
    email: "",
    orderId: "",
    issueType: "Missing Item",
    message: "",
  });
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    } catch {
      // ignore storage errors
    }
  }, [tickets]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email, and what happened.");
      return;
    }

    const ticket = {
      id: `MS-${Math.floor(100000 + Math.random() * 900000)}`,
      status: "Pending (24h SLA)",
      ...form,
      createdAt: new Date().toISOString(),
    };

    setTickets((prev) => [ticket, ...prev]);
    setSubmittedTicket(ticket);
    setForm({
      name: "",
      email: "",
      orderId: "",
      issueType: "Missing Item",
      message: "",
    });
  };

  const handleDeleteTicket = (id) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
    if (submittedTicket?.id === id) setSubmittedTicket(null);
  };

  return (
    <main className="app-main page-section">
      <div className="container stack-md">
        {/* Hero */}
        <section className="panel-card" style={{ padding: "36px 32px" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div style={{ maxWidth: 680 }}>
              <span className="hero-tag" style={{ marginBottom: 12 }}>
                Help Center &amp; Buyer Protection
              </span>
              <h1 className="section-title" style={{ fontSize: 32 }}>
                How to Shop, Order &amp; Resolve Missing Items
              </h1>
              <p
                style={{
                  fontSize: 15,
                  color: "var(--ink-secondary)",
                  marginTop: 10,
                  lineHeight: 1.65,
                }}
              >
                Everything you need to navigate MyStore, check delivery times across
                Pakistan, or reach our support team—guaranteed response within{" "}
                <strong>24 hours</strong>.
              </p>
            </div>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href="#support-form" className="btn-primary-pro">
                <HelpCircle size={16} />
                <span>Contact Support</span>
              </a>
              <Link to="/" className="btn-secondary-pro">
                <span>Back to Catalog</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* City Delivery & COD Estimator */}
        <CityEtaEstimator />

        {/* Step-by-Step Guide */}
        <section className="stack-sm">
          <div className="catalog-header" style={{ marginBottom: 4 }}>
            <h2 className="section-title" style={{ fontSize: 22 }}>
              Step-by-Step Ordering Guide
            </h2>
          </div>

          <div
            className="trust-grid"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              marginBottom: 0,
            }}
          >
            {ORDER_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.step} className="panel-card" style={{ padding: 20 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 12,
                    }}
                  >
                    <span className="trust-icon">
                      <Icon size={18} />
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 800,
                        color: "var(--brand-accent-hover)",
                        letterSpacing: "0.06em",
                      }}
                    >
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 13, color: "var(--ink-secondary)", lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Policy + Unboxing Proof + Support Form */}
        <section className="checkout-grid" style={{ alignItems: "start" }}>
          <div className="stack-md">
            <div className="panel-card">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <span
                  className="trust-icon"
                  style={{ background: "#fff1f2", color: "var(--danger)" }}
                >
                  <PackageX size={18} />
                </span>
                <div>
                  <h2 style={{ fontSize: 19, fontWeight: 800 }}>
                    Missing or Incomplete Order Policy
                  </h2>
                  <p style={{ fontSize: 12, color: "var(--ink-muted)" }}>
                    Report within 7 days of delivery for priority resolution
                  </p>
                </div>
              </div>

              <ul
                style={{
                  paddingLeft: 18,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  fontSize: 14,
                  color: "var(--ink-secondary)",
                  lineHeight: 1.6,
                }}
              >
                <li>
                  <strong>Verification:</strong> Share your Order ID, item name, and a
                  photo of the outer parcel + packing slip/invoice.
                </li>
                <li>
                  <strong>Replacement First:</strong> If the seller has stock, we dispatch
                  the missing item at zero extra shipping cost.
                </li>
                <li>
                  <strong>Refund / Credit:</strong> If out of stock, receive a full PKR
                  refund or store credit via your original payment channel or IBFT.
                </li>
              </ul>

              <div
                style={{
                  marginTop: 16,
                  padding: 12,
                  borderRadius: 12,
                  background: "var(--bg-subtle)",
                  border: "1px solid var(--border-light)",
                  display: "flex",
                  gap: 10,
                  alignItems: "flex-start",
                }}
              >
                <Camera size={16} style={{ color: "var(--brand-accent-hover)", marginTop: 2, flexShrink: 0 }} />
                <div style={{ fontSize: 12.5, color: "var(--ink-secondary)", lineHeight: 1.55 }}>
                  <strong>Unboxing tip:</strong> Snap a quick photo of the sealed parcel
                  label and packing slip before discarding the flyer—it speeds up claim
                  approval.
                </div>
              </div>
            </div>

            {/* FAQs */}
            <div className="panel-card stack-sm">
              <h2 style={{ fontSize: 19, fontWeight: 800, marginBottom: 4 }}>
                Quick Answers
              </h2>
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    style={{
                      border: "1px solid var(--border-light)",
                      borderRadius: 12,
                      overflow: "hidden",
                      background: "#ffffff",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      style={{
                        width: "100%",
                        padding: "14px 16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12,
                        background: "transparent",
                        border: "none",
                        textAlign: "left",
                        fontSize: 14,
                        fontWeight: 700,
                        color: "var(--ink-primary)",
                        cursor: "pointer",
                      }}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={16}
                        style={{
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s ease",
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: "0 16px 14px",
                          fontSize: 13,
                          color: "var(--ink-secondary)",
                          lineHeight: 1.6,
                        }}
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Support Form + Saved Ticket History */}
          <div className="stack-md">
            <div className="panel-card" id="support-form">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                  marginBottom: 14,
                }}
              >
                <div>
                  <h2 style={{ fontSize: 20, fontWeight: 800 }}>Contact Support Team</h2>
                  <p style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>
                    We&apos;ll contact you within <strong>24 hours</strong>.
                  </p>
                </div>
                <span
                  className="hero-tag"
                  style={{
                    marginBottom: 0,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <Clock size={12} />
                  24h SLA
                </span>
              </div>

              {submittedTicket && (
                <div
                  style={{
                    padding: 14,
                    borderRadius: 12,
                    background: "#ecfdf5",
                    border: "1px solid #a7f3d0",
                    color: "#065f46",
                    marginBottom: 16,
                    fontSize: 13,
                    lineHeight: 1.55,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700 }}>
                    <CheckCircle2 size={16} />
                    <span>Ticket #{submittedTicket.id} received</span>
                  </div>
                  <p style={{ marginTop: 4 }}>
                    Our support team will reach out to{" "}
                    <strong>{submittedTicket.email}</strong> within 24 hours regarding{" "}
                    <strong>{submittedTicket.issueType}</strong>.
                  </p>
                </div>
              )}

              {error && (
                <div
                  style={{
                    padding: 12,
                    borderRadius: 10,
                    background: "#fff1f2",
                    border: "1px solid #fecdd3",
                    color: "#9f1239",
                    fontSize: 13,
                    marginBottom: 12,
                  }}
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="stack-sm">
                <div className="form-grid-2">
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name *"
                    className="form-control"
                  />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email address *"
                    className="form-control"
                  />
                </div>

                <div className="form-grid-2">
                  <input
                    type="text"
                    name="orderId"
                    value={form.orderId}
                    onChange={handleChange}
                    placeholder="Order ID (e.g. ORD-4821)"
                    className="form-control"
                  />
                  <select
                    name="issueType"
                    value={form.issueType}
                    onChange={handleChange}
                    className="form-control"
                    aria-label="Issue type"
                  >
                    <option value="Missing Item">Missing Item in Parcel</option>
                    <option value="Damaged / Wrong Item">Damaged or Wrong Item</option>
                    <option value="Delivery Delay">Delivery Delay</option>
                    <option value="Payment / Refund">Payment or Refund Query</option>
                    <option value="General Help">General Site Help</option>
                  </select>
                </div>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe what is missing or what you need help with (include product names & quantities) *"
                  className="form-control"
                />

                <button type="submit" className="btn-primary-pro" style={{ width: "100%" }}>
                  <Send size={15} />
                  <span>Submit Support Request (24h Reply)</span>
                </button>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    color: "var(--ink-muted)",
                    marginTop: 4,
                  }}
                >
                  <ShieldCheck size={14} />
                  <span>Support hours: Mon–Sat, 10 AM – 9 PM PKT • support@mystore.pk</span>
                </div>
              </form>
            </div>

            {/* Saved Tickets List */}
            {tickets.length > 0 && (
              <div className="panel-card stack-sm">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Ticket size={16} style={{ color: "var(--brand-accent-hover)" }} />
                    <h3 style={{ fontSize: 16, fontWeight: 800 }}>
                      Your Recent Tickets ({tickets.length})
                    </h3>
                  </div>
                </div>

                <div className="stack-sm">
                  {tickets.map((t) => (
                    <div
                      key={t.id}
                      style={{
                        padding: "12px 14px",
                        borderRadius: 12,
                        border: "1px solid var(--border-light)",
                        background: "var(--bg-subtle)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 10,
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            flexWrap: "wrap",
                            fontSize: 13,
                          }}
                        >
                          <strong>#{t.id}</strong>
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: 700,
                              padding: "2px 8px",
                              borderRadius: 999,
                              background: "var(--promo-amber-soft)",
                              color: "#b45309",
                            }}
                          >
                            {t.status || "Pending (24h SLA)"}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            color: "var(--ink-secondary)",
                            marginTop: 4,
                          }}
                        >
                          {t.issueType}
                          {t.orderId ? ` • Order: ${t.orderId}` : ""}
                        </div>
                        <div
                          style={{
                            fontSize: 11.5,
                            color: "var(--ink-muted)",
                            marginTop: 2,
                          }}
                        >
                          {new Date(t.createdAt).toLocaleString()}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteTicket(t.id)}
                        aria-label={`Remove ticket ${t.id}`}
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "var(--ink-muted)",
                          cursor: "pointer",
                          padding: 4,
                          borderRadius: 8,
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  Store,
  Users,
  CheckCircle2,
  ArrowRight,
  MapPin,
  CreditCard,
} from "lucide-react";

const STATS = [
  { value: "50+", label: "Verified Local Sellers" },
  { value: "4", label: "Core Departments" },
  { value: "4.9 ★", label: "Average Store Rating" },
  { value: "100%", label: "Buyer Protection" },
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Verified Sellers Only",
    desc: "Every clothing brand, shoe store, electronics shop, and cosmetics vendor goes through quality checks before listing.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    desc: "Fast shipping across Pakistan with free delivery on orders above Rs. 5,000 and flat Rs. 250 standard shipping below that.",
  },
  {
    icon: CreditCard,
    title: "Flexible Payments",
    desc: "Pay the way you prefer with Cash on Delivery (COD), JazzCash / Easypaisa, or direct Bank Transfer (IBFT).",
  },
  {
    icon: RotateCcw,
    title: "7-Day Easy Returns",
    desc: "Changed your mind or got the wrong size? Unused items in original packaging are covered by our 7-day return & exchange policy.",
  },
];

export default function About() {
  return (
    <main className="app-main page-section">
      <div className="container stack-md">
        {/* Hero */}
        <section className="pro-hero" style={{ marginBottom: 8 }}>
          <div>
            <span className="hero-tag">About MyStore</span>
            <h1 className="pro-hero-title">
              Built for Trusted Shopping Across Pakistan.
            </h1>
            <p className="pro-hero-subtitle">
              MyStore brings together independent local brands and verified
              merchants in one unified marketplace—making it effortless to
              discover quality clothing, footwear, electronics, and cosmetics
              with a single cart and reliable nationwide delivery.
            </p>

            <div className="hero-cta-row">
              <Link to="/" className="btn-primary-pro">
                <span>Browse Catalog</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/sell" className="btn-secondary-pro">
                <Store size={15} />
                <span>Become a Seller</span>
              </Link>
            </div>
          </div>

          <div className="hero-showcase">
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000&q=80"
              alt="Modern online marketplace shopping experience"
            />
          </div>
        </section>

        {/* Stats Strip */}
        <section
          className="panel-card"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 20,
            textAlign: "center",
          }}
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: "var(--ink-primary)",
                  letterSpacing: "-0.02em",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "var(--ink-muted)",
                  marginTop: 4,
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </section>

        {/* Why Shop With Us */}
        <section style={{ marginTop: 12 }}>
          <div className="catalog-header">
            <div>
              <h2 className="section-title">Why Choose MyStore</h2>
              <p style={{ fontSize: 14, color: "var(--ink-muted)", marginTop: 4 }}>
                Simple policies, honest pricing in PKR, and dependable support.
              </p>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 18,
            }}
          >
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="panel-card" style={{ padding: 22 }}>
                <div
                  className="trust-icon"
                  style={{
                    marginBottom: 14,
                    background: "#eef2ff",
                    color: "var(--brand-accent)",
                  }}
                >
                  <Icon size={20} />
                </div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: "var(--ink-primary)",
                    marginBottom: 6,
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--ink-secondary)",
                    lineHeight: 1.55,
                  }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Buyer & Seller Promise */}
        <section
          className="panel-card"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 28,
            alignItems: "center",
            background: "#111827",
            color: "#ffffff",
            border: "none",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "#a5b4fc",
                marginBottom: 10,
              }}
            >
              <MapPin size={14} />
              <span>Made for Local Commerce</span>
            </div>
            <h2
              style={{
                fontSize: 26,
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: 12,
              }}
            >
              Have a brand or store? Grow with us.
            </h2>
            <p style={{ fontSize: 14, color: "#d1d5db", lineHeight: 1.6 }}>
              List your products on MyStore to reach shoppers nationwide without
              building an e-commerce store from scratch.
            </p>
          </div>

          <div className="stack-sm">
            {[
              "Unified storefront with clean product cards",
              "Direct Cash on Delivery & digital wallet checkout",
              "Transparent vendor visibility on every listing",
            ].map((point) => (
              <div
                key={point}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 14,
                  color: "#f3f4f6",
                }}
              >
                <CheckCircle2 size={18} style={{ color: "#34d399", flexShrink: 0 }} />
                <span>{point}</span>
              </div>
            ))}

            <div style={{ marginTop: 12 }}>
              <Link
                to="/sell"
                className="btn-secondary-pro"
                style={{ background: "#ffffff", color: "#111827" }}
              >
                <Users size={15} />
                <span>Start Selling Today</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
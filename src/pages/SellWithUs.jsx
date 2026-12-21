import { useState } from "react";
import { Store, CheckCircle2, TrendingUp, Users, ShieldCheck } from "lucide-react";

const INITIAL_SELLER_FORM = {
  storeName: "",
  ownerName: "",
  phone: "",
  email: "",
  category: "",
  city: "",
  payoutMethod: "Bank Transfer",
  description: "",
};

const SELLER_PERKS = [
  {
    icon: Users,
    title: "Nationwide Reach",
    desc: "Connect with active buyers across Pakistan",
  },
  {
    icon: TrendingUp,
    title: "Zero Setup Fee",
    desc: "List your products & pay only per order",
  },
  {
    icon: ShieldCheck,
    title: "Fast Payouts",
    desc: "Weekly bank or JazzCash/Easypaisa transfers",
  },
];

const SELLER_CATEGORIES = [
  "Clothing & Apparel",
  "Shoes & Footwear",
  "Electronics & Accessories",
  "Cosmetics & Skincare",
];

const PAYOUT_METHODS = [
  "Bank Transfer",
  "JazzCash",
  "Easypaisa",
];

export default function SellWithUs() {
  const [formData, setFormData] = useState(INITIAL_SELLER_FORM);
  const [submittedApplication, setSubmittedApplication] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const applicationId = `SLR-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedApplication({
      id: applicationId,
      storeName: formData.storeName.trim(),
      ownerName: formData.ownerName.trim(),
      city: formData.city.trim(),
      category: formData.category,
      payoutMethod: formData.payoutMethod,
    });

    setFormData(INITIAL_SELLER_FORM);
  };

  if (submittedApplication) {
    return (
      <main className="app-main page-section">
        <div className="container" style={{ maxWidth: 640 }}>
          <div className="panel-card" style={{ textAlign: "center", padding: 44 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "999px",
                background: "#dcfce7",
                color: "#059669",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <CheckCircle2 size={32} />
            </div>

            <h1 className="section-title">Application Received</h1>
            <p
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#4f46e5",
                marginTop: 6,
              }}
            >
              Application ID: {submittedApplication.id}
            </p>

            <p
              style={{
                color: "var(--ink-secondary)",
                marginTop: 12,
                lineHeight: 1.6,
                fontSize: 14,
              }}
            >
              Shukriya <strong>{submittedApplication.ownerName}</strong>! Your store{" "}
              <strong>{submittedApplication.storeName}</strong> ({submittedApplication.category},{" "}
              {submittedApplication.city}) is queued for review. Settlement method:{" "}
              <strong>{submittedApplication.payoutMethod}</strong>. Our onboarding team will
              contact you within 24 hours.
            </p>

            <div style={{ marginTop: 24 }}>
              <button
                type="button"
                onClick={() => setSubmittedApplication(null)}
                className="btn-primary-pro"
              >
                Register Another Store
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="app-main page-section">
      <div className="container" style={{ maxWidth: 960 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <span className="hero-tag">Partner Program</span>
          <h1 className="section-title" style={{ fontSize: 32, marginTop: 8 }}>
            Grow Your Business With Us
          </h1>
          <p
            style={{
              color: "var(--ink-secondary)",
              maxWidth: 560,
              margin: "10px auto 0",
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            Sell clothing, shoes, electronics, or cosmetics to customers across Pakistan from one unified storefront.
          </p>
        </div>

        {/* Seller Benefits */}
        <section className="trust-grid" style={{ marginBottom: 28 }}>
          {SELLER_PERKS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="trust-card">
              <div className="trust-icon">
                <Icon size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{title}</div>
                <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>{desc}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Seller Registration Form */}
        <form onSubmit={handleSubmit} className="panel-card stack-md">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              paddingBottom: 14,
              borderBottom: "1px solid var(--border-light)",
            }}
          >
            <Store size={20} />
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>Seller Registration Form</h2>
          </div>

          <div className="form-grid-2">
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                Business / Store Name *
              </label>
              <input
                required
                type="text"
                name="storeName"
                value={formData.storeName}
                onChange={handleChange}
                placeholder="e.g. Chenab Threads"
                className="form-control"
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                Owner Full Name *
              </label>
              <input
                required
                type="text"
                name="ownerName"
                value={formData.ownerName}
                onChange={handleChange}
                placeholder="e.g. Usman Tariq"
                className="form-control"
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                WhatsApp / Phone Number *
              </label>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="03XX-XXXXXXX"
                className="form-control"
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                Business Email *
              </label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="store@example.com"
                className="form-control"
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                Main Category *
              </label>
              <select
                required
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-control"
              >
                <option value="" disabled>
                  Select Main Category
                </option>
                {SELLER_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                City *
              </label>
              <input
                required
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="e.g. Faisalabad, Lahore, Karachi"
                className="form-control"
              />
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
              Preferred Payout Method
            </label>
            <select
              name="payoutMethod"
              value={formData.payoutMethod}
              onChange={handleChange}
              className="form-control"
            >
              {PAYOUT_METHODS.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
              Catalog &amp; Social Page Details
            </label>
            <textarea
              rows={3}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Share what products you sell, estimated monthly stock, or Instagram/Facebook page link"
              className="form-control"
            />
          </div>

          <button
            type="submit"
            className="btn-primary-pro"
            style={{ width: "100%", justifyContent: "center" }}
          >
            Submit Seller Application
          </button>
        </form>
      </div>
    </main>
  );
}
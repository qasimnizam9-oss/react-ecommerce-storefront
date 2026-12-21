import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle2, Lock, ShoppingBag, Store } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPKR } from "../utils/formatPrice";

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
  paymentMethod: "cod",
  notes: "",
};

const PAYMENT_OPTIONS = [
  {
    id: "cod",
    label: "Cash on Delivery (COD)",
    detail: "Pay in cash when your parcel arrives at your doorstep.",
  },
  {
    id: "wallet",
    label: "JazzCash / Easypaisa",
    detail: "Mobile wallet transfer details will be shared after confirmation.",
  },
  {
    id: "bank",
    label: "Bank Transfer (IBFT)",
    detail: "Direct bank transfer with instant order slip verification.",
  },
];

export default function Checkout() {
  const { cart, subtotal, shippingFee, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [orderSummary, setOrderSummary] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const generatedId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const chosenMethod =
      PAYMENT_OPTIONS.find((m) => m.id === formData.paymentMethod)?.label ||
      "Cash on Delivery (COD)";

    setOrderSummary({
      id: generatedId,
      customer: formData.fullName.trim(),
      phone: formData.phone.trim(),
      city: formData.city.trim(),
      paymentLabel: chosenMethod,
      total: totalPrice,
    });

    clearCart();
    setFormData(INITIAL_FORM);
  };

  if (orderSummary) {
    return (
      <main className="app-main page-section">
        <div className="container" style={{ maxWidth: 600 }}>
          <div className="panel-card" style={{ textAlign: "center", padding: 40 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: "999px",
                background: "#dcfce7",
                color: "#059669",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <CheckCircle2 size={30} />
            </div>

            <h1 className="section-title">Order Confirmed</h1>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#4f46e5", marginTop: 6 }}>
              Order Reference: {orderSummary.id}
            </p>

            <p style={{ fontSize: 14, color: "#4b5563", marginTop: 12, lineHeight: 1.6 }}>
              Shukriya <strong>{orderSummary.customer}</strong>! Your order for{" "}
              <strong>{orderSummary.city}</strong> ({orderSummary.paymentLabel}) has been
              recorded for <strong>{formatPKR(orderSummary.total)}</strong>. Our team will
              reach out on <strong>{orderSummary.phone}</strong> for confirmation.
            </p>

            <div style={{ marginTop: 24 }}>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="btn-primary btn-primary-pro"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="app-main page-section">
        <div className="container" style={{ maxWidth: 560 }}>
          <div className="panel-card" style={{ textAlign: "center", padding: 44 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "999px",
                background: "#f4f4f5",
                color: "#6b7280",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 14px",
              }}
            >
              <ShoppingBag size={24} />
            </div>
            <h1 className="section-title" style={{ fontSize: 20 }}>
              Your cart is currently empty
            </h1>
            <p style={{ fontSize: 14, color: "#6b7280", marginTop: 8 }}>
              Add items from the catalog before proceeding to checkout.
            </p>
            <div style={{ marginTop: 20 }}>
              <Link to="/" className="btn-primary btn-primary-pro">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const activePayment = PAYMENT_OPTIONS.find(
    (item) => item.id === formData.paymentMethod
  );

  return (
    <main className="app-main page-section">
      <div className="container">
        <div className="checkout-grid">
          {/* Shipping & Payment Form */}
          <form onSubmit={handleSubmit} className="panel-card stack-md">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 14,
                borderBottom: "1px solid var(--border-light)",
              }}
            >
              <h1 style={{ fontSize: 20, fontWeight: 800 }}>Shipping &amp; Payment</h1>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 12,
                  color: "#6b7280",
                }}
              >
                <Lock size={14} /> Encrypted Checkout
              </span>
            </div>

            <div className="form-grid-2">
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g. Ali Raza"
                  className="form-control"
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                  Mobile / WhatsApp *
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
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                Email Address *
              </label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className="form-control"
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                Complete Delivery Address *
              </label>
              <input
                required
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="House / Street / Sector / Landmark"
                className="form-control"
              />
            </div>

            <div className="form-grid-2">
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

              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                  Postal Code (Optional)
                </label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="e.g. 38000"
                  className="form-control"
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                Payment Method
              </label>
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className="form-control"
              >
                {PAYMENT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              {activePayment && (
                <p style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>
                  {activePayment.detail}
                </p>
              )}
            </div>

            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                Delivery Instructions (Optional)
              </label>
              <input
                type="text"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Preferred delivery time or call before arrival"
                className="form-control"
              />
            </div>

            <button
              type="submit"
              disabled={cart.length === 0}
              className="btn-primary btn-primary-pro"
              style={{ width: "100%", padding: "14px 20px", marginTop: 4 }}
            >
              Place Order • {formatPKR(totalPrice)}
            </button>
          </form>

          {/* Order Summary */}
          <aside className="panel-card" style={{ height: "fit-content" }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
              Order Summary ({cart.reduce((acc, i) => acc + i.qty, 0)})
            </h2>

            <div className="stack-sm" style={{ maxHeight: 320, overflowY: "auto", paddingRight: 4 }}>
              {cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    paddingBottom: 12,
                    borderBottom: "1px solid #f1f5f9",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 10,
                      objectFit: "cover",
                      background: "#f4f4f5",
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {item.name}
                    </p>
                    {item.vendor && (
                      <p
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: 11,
                          color: "#6b7280",
                        }}
                      >
                        <Store size={11} />
                        <span>{item.vendor}</span>
                      </p>
                    )}
                    <p style={{ fontSize: 12, color: "#6b7280" }}>Qty: {item.qty}</p>
                  </div>

                  <span style={{ fontSize: 14, fontWeight: 700 }}>
                    {formatPKR(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="stack-sm" style={{ marginTop: 18, paddingTop: 14, borderTop: "1px solid var(--border-light)" }}>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatPKR(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Charges</span>
                <span>{shippingFee === 0 ? "Free" : formatPKR(shippingFee)}</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>{formatPKR(totalPrice)}</span>
              </div>
            </div>
          </aside>
        </div>
        
      </div>
    </main>
  );
}
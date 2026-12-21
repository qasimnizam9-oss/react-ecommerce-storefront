import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import {
  Store,
  Truck,
  ShieldCheck,
  CreditCard,
  Mail,
} from "lucide-react";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import SellWithUs from "./pages/SellWithUs";
import About from "./pages/About";
import Wishlist from "./pages/Wishlist";
import Help from "./pages/Help";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  return (
    <main className="app-main page-section">
      <div className="container" style={{ maxWidth: 560 }}>
        <div
          className="panel-card"
          style={{ textAlign: "center", padding: "48px 32px" }}
        >
          <span className="hero-tag" style={{ marginBottom: 12 }}>
            Error 404
          </span>
          <h1 className="section-title">Page Not Found</h1>
          <p
            style={{
              fontSize: 14,
              color: "var(--ink-muted)",
              marginTop: 8,
              lineHeight: 1.6,
            }}
          >
            The page you requested does not exist or may have been moved.
          </p>
          <div
            style={{
              marginTop: 24,
              display: "flex",
              justifyContent: "center",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <Link to="/" className="btn-primary-pro">
              Back to Home
            </Link>
            <Link to="/about" className="btn-secondary-pro">
              About MyStore
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="footer-pro" id="help-footer">
      {/* Top Perks Strip */}
      <div className="footer-perks">
        <div className="container footer-perks-grid">
          <div className="footer-perk-item">
            <Truck size={18} />
            <div>
              <strong>Free Delivery Over Rs. 5,000</strong>
              <span>Flat Rs. 250 standard shipping nationwide</span>
            </div>
          </div>
          <div className="footer-perk-item">
            <CreditCard size={18} />
            <div>
              <strong>Flexible Payments</strong>
              <span>Cash on Delivery, Mobile Wallets &amp; Bank Transfer</span>
            </div>
          </div>
          <div className="footer-perk-item">
            <ShieldCheck size={18} />
            <div>
              <strong>Verified Sellers</strong>
              <span>Quality-checked brands &amp; 7-day easy returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="container footer-main-grid">
        <div className="footer-brand-col">
          <Link to="/" className="brand-logo footer-logo">
            <span className="brand-icon footer-brand-icon">
              <Store size={20} />
            </span>
            <span>
              MyStore<span className="brand-dot">.</span>
            </span>
          </Link>
          <p className="footer-desc">
            Pakistan&apos;s multi-brand marketplace for clothing, footwear,
            electronics, and cosmetics—one cart, trusted local sellers.
          </p>

          <form className="footer-newsletter" onSubmit={handleSubscribe}>
            <div className="footer-newsletter-box">
              <Mail size={15} className="footer-newsletter-icon" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Get PKR flash deals & drops"
                aria-label="Email for deals and drops"
                className="footer-newsletter-input"
              />
              <button type="submit" className="footer-newsletter-btn">
                {subscribed ? "Joined" : "Join"}
              </button>
            </div>
            {subscribed && (
              <span className="footer-newsletter-note">
                You&apos;re on the list for weekly MyStore drops.
              </span>
            )}
          </form>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Shop</h3>
          <Link to="/" className="footer-link">Catalog</Link>
          <Link to="/wishlist" className="footer-link">Smart Wishlist</Link>
          <Link to="/checkout" className="footer-link">Checkout</Link>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Marketplace</h3>
          <Link to="/about" className="footer-link">About MyStore</Link>
          <Link to="/sell" className="footer-link">Sell With Us</Link>
          <Link to="/#catalog-section" className="footer-link">Categories</Link>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Customer Care</h3>
          <Link to="/help" className="footer-link">Help Center &amp; Guide</Link>
          <Link to="/help#support-form" className="footer-link">Missing Item Support (24h)</Link>
          <span className="footer-muted">Mon–Sat, 10 AM – 9 PM PKT</span>
          <span className="footer-muted">support@mystore.pk</span>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 MyStore. All rights reserved.</p>
          <div className="footer-badges">
            <span className="footer-pill">PKR</span>
            <span className="footer-pill">COD</span>
            <span className="footer-pill">JazzCash / Easypaisa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="app-shell">
          <Navbar />
          <CartDrawer />

          <div className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/sell" element={<SellWithUs />} />
              <Route path="/about" element={<About />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/help" element={<Help />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>

          <SiteFooter />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
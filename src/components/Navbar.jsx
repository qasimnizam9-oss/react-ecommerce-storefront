import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
  ShoppingBag,
  Search,
  Store,
  X,
  Info,
  Heart,
  HelpCircle,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPKR } from "../utils/formatPrice";

const NAV_LINKS = [
  { to: "/", label: "Catalog", end: true },
  { to: "/sell", label: "Sell With Us", end: false },
];

export default function Navbar() {
  const { totalItems, subtotal, setIsOpen, searchQuery, setSearchQuery } =
    useCart();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const desktopInputRef = useRef(null);
  const mobileInputRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleKeyDown = (e) => {
      const target = e.target;
      const isTypingField =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable;

      if (e.key === "/" && !isTypingField) {
        e.preventDefault();
        if (window.innerWidth >= 768) {
          desktopInputRef.current?.focus();
        } else {
          setMobileSearchOpen(true);
          setTimeout(() => mobileInputRef.current?.focus(), 0);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    setMobileSearchOpen(false);
  }, [location.pathname]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Escape") {
      setSearchQuery("");
      setMobileSearchOpen(false);
      e.currentTarget.blur();
    } else if (e.key === "Enter") {
      if (location.pathname !== "/") {
        navigate("/");
      }
      setTimeout(() => {
        document
          .getElementById("catalog-section")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  };

  const handleResetHome = () => {
    setSearchQuery("");
    setMobileSearchOpen(false);
  };

  return (
    <header className="site-header">
      {/* Top Utility & Announcement Bar */}
      <div className="announcement-bar">
        <div className="container topbar-inner">
          <span className="topbar-notice">
            Free delivery across Pakistan on orders over Rs. 5,000 • Cash on
            Delivery available
          </span>

          <div className="topbar-links" aria-label="Quick links">
            <Link to="/about" className="topbar-link">
              <Info size={13} />
              <span>About</span>
            </Link>

            <Link to="/wishlist" className="topbar-link">
              <Heart size={13} />
              <span>Wishlist</span>
            </Link>

            <Link
              to="/help"
              className={`topbar-link ${
                location.pathname === "/help" ? "is-active-link" : ""
              }`}
            >
              <HelpCircle size={13} />
              <span>Help</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo" onClick={handleResetHome}>
          <span className="brand-icon">
            <Store size={20} />
          </span>
          <span>
            MyStore<span className="brand-dot">.</span>
          </span>
        </Link>

        {/* Desktop Search */}
        <div className="search-box">
          <Search size={16} className="search-icon" />
          <input
            ref={desktopInputRef}
            type="search"
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search clothing, shoes, electronics, cosmetics..."
            className="search-input"
            aria-label="Search products, categories, or stores"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                desktopInputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="search-clear-btn"
            >
              <X size={13} />
            </button>
          ) : (
            <kbd className="search-kbd" aria-hidden="true">
              /
            </kbd>
          )}
        </div>

        {/* Primary Navigation & Cart */}
        <nav className="nav-actions" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link ${isActive ? "is-active-link" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <button
            type="button"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            className="mobile-search-toggle"
            aria-expanded={mobileSearchOpen}
            aria-label={
              mobileSearchOpen ? "Close search bar" : "Open search bar"
            }
          >
            {mobileSearchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="cart-btn"
            aria-label={`Open shopping cart with ${totalItems} ${
              totalItems === 1 ? "item" : "items"
            }`}
          >
            <ShoppingBag size={17} />
            <span className="cart-label">Cart</span>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            {subtotal > 0 && (
              <span className="cart-subtotal-pill">{formatPKR(subtotal)}</span>
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Search Bar */}
      {mobileSearchOpen && (
        <div className="container mobile-search-panel">
          <div style={{ position: "relative" }}>
            <Search size={16} className="search-icon" />
            <input
              ref={mobileInputRef}
              type="search"
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search products or stores..."
              className="search-input"
              aria-label="Mobile product search"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  mobileInputRef.current?.focus();
                }}
                aria-label="Clear mobile search query"
                className="search-clear-btn"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
import { useMemo, useRef, useState } from "react";
import {
  ShieldCheck,
  Truck,
  RotateCcw,
  ArrowRight,
  SlidersHorizontal,
  Sparkles,
  Flame,
} from "lucide-react";
import { products, categories, departments } from "../data/products";
import { useCart } from "../context/CartContext";
import { formatPKR } from "../utils/formatPrice";
import ProductCard from "../components/ProductCard";
import StoreChatbot from "../components/StoreChatbot";

const TRUST_FEATURES = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    desc: "Free on orders over Rs. 5,000 • Cash on Delivery",
  },
  {
    icon: ShieldCheck,
    title: "Verified Sellers",
    desc: "Authentic clothing, shoes, tech & cosmetics",
  },
  {
    icon: RotateCcw,
    title: "Easy 7-Day Returns",
    desc: "Hassle-free exchange & buyer protection",
  },
];

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const QUICK_FILTERS = [
  { id: "all", label: "All Picks" },
  { id: "sale", label: "On Sale" },
  { id: "budget", label: "Under Rs. 3,500" },
  { id: "top-rated", label: "4.8★ & Above" },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [quickFilter, setQuickFilter] = useState("all");
  const [selectedVendor, setSelectedVendor] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const catalogRef = useRef(null);

  const {
    searchQuery,
    setSearchQuery,
    subtotal,
    freeShippingThreshold,
    remainingForFreeShipping,
    setIsOpen,
  } = useCart();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const vendors = useMemo(() => {
    const names = Array.from(
      new Set(products.map((item) => item.vendor).filter(Boolean))
    );
    return ["All", ...names];
  }, []);

  const filteredProducts = useMemo(() => {
    const matches = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      if (!matchesCategory) return false;

      const matchesVendor =
        selectedVendor === "All" || product.vendor === selectedVendor;
      if (!matchesVendor) return false;

      if (quickFilter === "sale") {
        const hasDiscount =
          typeof product.originalPrice === "number" &&
          product.originalPrice > product.price;
        if (!hasDiscount && !product.badge) return false;
      } else if (quickFilter === "budget") {
        if (product.price > 3500) return false;
      } else if (quickFilter === "top-rated") {
        if ((product.rating || 0) < 4.8) return false;
      }

      if (!normalizedQuery) return true;

      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        (product.vendor && product.vendor.toLowerCase().includes(normalizedQuery))
      );
    });

    if (sortBy === "price-asc") {
      return [...matches].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...matches].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...matches].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return matches;
  }, [selectedCategory, selectedVendor, quickFilter, normalizedQuery, sortBy]);

  const handleSelectDepartment = (name) => {
    setSelectedCategory(name);
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setQuickFilter("all");
    setSelectedVendor("All");
    setSortBy("featured");
    setSearchQuery("");
  };

  const hasActiveFilters =
    selectedCategory !== "All" ||
    quickFilter !== "all" ||
    selectedVendor !== "All" ||
    Boolean(normalizedQuery) ||
    sortBy !== "featured";

  const shippingProgress =
    freeShippingThreshold > 0
      ? Math.min(100, (subtotal / freeShippingThreshold) * 100)
      : 100;

  return (
    <>
      <main className="app-main page-section">
        <div className="container">
          {/* Marketplace Hero */}
          <section className="pro-hero">
            <div>
              <span className="hero-tag">Pakistan&apos;s Multi-Brand Marketplace</span>
              <h1 className="pro-hero-title">Everything You Need, All in One Place.</h1>
              <p className="pro-hero-subtitle">
                Shop verified local stores across Clothing, Footwear, Electronics, and Cosmetics — with one unified cart and Cash on Delivery nationwide.
              </p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  onClick={() => handleSelectDepartment("All")}
                  className="btn-primary-pro"
                >
                  <span>Explore All Stores</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuickFilter("sale");
                    catalogRef.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-secondary-pro"
                >
                  <Flame size={15} />
                  <span>Hot Deals</span>
                </button>
              </div>

              <div className="hero-stats">
                <div>
                  <div className="hero-stat-num">50+</div>
                  <div className="hero-stat-label">Verified Sellers</div>
                </div>
                <div>
                  <div className="hero-stat-num">{departments.length}</div>
                  <div className="hero-stat-label">Departments</div>
                </div>
                <div>
                  <div className="hero-stat-num">4.9 ★</div>
                  <div className="hero-stat-label">Avg. Store Rating</div>
                </div>
              </div>
            </div>

            <div className="hero-showcase">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000&q=80"
                alt="Multi-Category Marketplace Shopping"
              />
            </div>
          </section>

          {/* Live Cart & Free Delivery Strip */}
          <section
            className="panel-card"
            style={{
              marginBottom: 32,
              padding: "16px 20px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              background: "#ffffff",
            }}
          >
            <div style={{ flex: 1, minWidth: 240 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                <Sparkles size={16} style={{ color: "#4f46e5" }} />
                <span>
                  {subtotal === 0
                    ? `Free nationwide delivery starts at ${formatPKR(freeShippingThreshold)} • COD on all orders`
                    : remainingForFreeShipping === 0
                    ? "Free nationwide delivery unlocked on your cart!"
                    : `Add ${formatPKR(remainingForFreeShipping)} more to unlock free delivery`}
                </span>
              </div>

              <div
                style={{
                  marginTop: 8,
                  height: 6,
                  width: "100%",
                  maxWidth: 420,
                  background: "#e5e7eb",
                  borderRadius: 999,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${shippingProgress}%`,
                    background:
                      remainingForFreeShipping === 0 && subtotal > 0
                        ? "#059669"
                        : "#111827",
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="btn-secondary-pro"
              style={{ padding: "9px 16px", fontSize: 13 }}
            >
              {subtotal > 0 ? `View Cart (${formatPKR(subtotal)})` : "Open Cart"}
            </button>
          </section>

          {/* Shop by Department */}
          <section style={{ marginBottom: 36 }}>
            <div className="catalog-header">
              <h2 className="section-title">Shop by Department</h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 16,
              }}
            >
              {departments.map((dept) => {
                const isSelected = selectedCategory === dept.name;
                return (
                  <button
                    key={dept.name}
                    type="button"
                    onClick={() => handleSelectDepartment(dept.name)}
                    aria-pressed={isSelected}
                    style={{
                      textAlign: "left",
                      background: "#ffffff",
                      border: isSelected ? "2px solid #111827" : "1px solid #e5e7eb",
                      borderRadius: 16,
                      overflow: "hidden",
                      cursor: "pointer",
                      padding: 0,
                      transition: "border-color 0.2s ease, transform 0.2s ease",
                    }}
                  >
                    <div
                      style={{
                        aspectRatio: "16 / 10",
                        overflow: "hidden",
                        background: "#f4f4f5",
                      }}
                    >
                      <img
                        src={dept.image}
                        alt={dept.name}
                        loading="lazy"
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <div style={{ padding: 14 }}>
                      <div style={{ fontWeight: 700, fontSize: 15, color: "#111827" }}>
                        {dept.name}
                      </div>
                      <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>
                        {dept.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Trust Bar */}
          <section className="trust-grid">
            {TRUST_FEATURES.map(({ icon: Icon, title, desc }) => (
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

          {/* Product Catalog */}
          <section id="catalog-section" ref={catalogRef}>
            <div className="catalog-header" style={{ flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 className="section-title">
                  {selectedCategory === "All"
                    ? "Featured Products"
                    : `${selectedCategory} Collection`}
                </h2>
                <p style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>
                  Showing {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "item" : "items"}
                  {selectedVendor !== "All" ? ` from ${selectedVendor}` : ""}
                  {normalizedQuery ? ` for "${searchQuery.trim()}"` : ""}
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <div className="category-pills">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`category-pill ${
                        selectedCategory === cat ? "active" : ""
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <label
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "7px 12px",
                    borderRadius: 999,
                    border: "1px solid #e5e7eb",
                    background: "#ffffff",
                    fontSize: 13,
                    color: "#374151",
                  }}
                >
                  <SlidersHorizontal size={14} />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort products"
                    style={{
                      border: "none",
                      outline: "none",
                      background: "transparent",
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#111827",
                      cursor: "pointer",
                    }}
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Quick Vibe Filters & Seller Filter */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {QUICK_FILTERS.map((qf) => {
                  const active = quickFilter === qf.id;
                  return (
                    <button
                      key={qf.id}
                      type="button"
                      onClick={() => setQuickFilter(qf.id)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: "pointer",
                        border: active ? "1px solid #111827" : "1px solid #e5e7eb",
                        background: active ? "#111827" : "#ffffff",
                        color: active ? "#ffffff" : "#374151",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {qf.label}
                    </button>
                  );
                })}
              </div>

              {vendors.length > 1 && (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>Store:</span>
                  <select
                    value={selectedVendor}
                    onChange={(e) => setSelectedVendor(e.target.value)}
                    aria-label="Filter by store"
                    style={{
                      padding: "6px 12px",
                      borderRadius: 999,
                      border: "1px solid #e5e7eb",
                      background: "#ffffff",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#111827",
                      cursor: "pointer",
                    }}
                  >
                    {vendors.map((vendor) => (
                      <option key={vendor} value={vendor}>
                        {vendor === "All" ? "All Stores" : vendor}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="panel-card" style={{ textAlign: "center", padding: 40 }}>
                <p style={{ fontWeight: 600, fontSize: 16, color: "#111827" }}>
                  No matching products found
                </p>
                <p style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 6 }}>
                  Try another keyword or clear your active filters.
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="btn-primary-pro"
                    style={{ marginTop: 16 }}
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <StoreChatbot />
    </>
  );
}
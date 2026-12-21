import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Trash2,
  ArrowRight,
  Check,
  Sparkles,
  Share2,
  Truck,
  Tag,
  Gift,
  Star,
  Clock,
  Bell,
  Wand2,
} from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { formatPKR } from "../utils/formatPrice";

const STORAGE_KEY = "mystore_wishlist";
const TAGS_KEY = "mystore_wishlist_tags";
const ALERTS_KEY = "mystore_wishlist_alerts";
const FREE_DELIVERY_THRESHOLD = 5000;

const PRIORITY_OPTIONS = [
  { id: "must-buy", label: "Must Buy", icon: Star, color: "#4f46e5", bg: "#eef2ff" },
  { id: "gift", label: "Gift Idea", icon: Gift, color: "#db2777", bg: "#fdf2f8" },
  { id: "later", label: "Save for Later", icon: Clock, color: "#6b7280", bg: "#f3f4f6" },
];

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function Wishlist() {
  const { addToCart } = useCart();

  const [savedIds, setSavedIds] = useState(() => {
    const data = loadJSON(STORAGE_KEY, []);
    return Array.isArray(data) ? data : [];
  });
  const [itemTags, setItemTags] = useState(() => loadJSON(TAGS_KEY, {}));
  const [priceAlerts, setPriceAlerts] = useState(() => loadJSON(ALERTS_KEY, {}));

  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [addedId, setAddedId] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {}
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(TAGS_KEY, JSON.stringify(itemTags));
    } catch {}
  }, [itemTags]);

  useEffect(() => {
    try {
      localStorage.setItem(ALERTS_KEY, JSON.stringify(priceAlerts));
    } catch {}
  }, [priceAlerts]);

  const savedProducts = useMemo(
    () => products.filter((p) => savedIds.includes(p.id)),
    [savedIds]
  );

  const recommendedProducts = useMemo(
    () => products.filter((p) => !savedIds.includes(p.id)).slice(0, 3),
    [savedIds]
  );

  const totalValue = savedProducts.reduce((sum, p) => sum + p.price, 0);
  const totalSavings = savedProducts.reduce(
    (sum, p) => sum + (p.originalPrice > p.price ? p.originalPrice - p.price : 0),
    0
  );
  const deliveryProgress = Math.min(
    100,
    Math.round((totalValue / FREE_DELIVERY_THRESHOLD) * 100)
  );
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - totalValue);

  const visibleProducts = useMemo(() => {
    let list = [...savedProducts];

    if (filter === "drops") {
      list = list.filter((p) => p.originalPrice > p.price);
    } else if (filter === "budget") {
      list = list.filter((p) => p.price <= 3000);
    } else if (filter === "alerts") {
      list = list.filter((p) => Boolean(priceAlerts[p.id]));
    } else if (filter === "must-buy" || filter === "gift") {
      list = list.filter((p) => itemTags[p.id] === filter);
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sortBy === "discount") {
      const getPct = (p) =>
        p.originalPrice > p.price
          ? (p.originalPrice - p.price) / p.originalPrice
          : 0;
      list.sort((a, b) => getPct(b) - getPct(a));
    }

    return list;
  }, [savedProducts, filter, sortBy, itemTags, priceAlerts]);

  const handleLoadSample = () => {
    const sample = products.slice(0, 3);
    setSavedIds(sample.map((p) => p.id));
    if (sample[0]) setItemTags((prev) => ({ ...prev, [sample[0].id]: "must-buy" }));
    if (sample[1]) setItemTags((prev) => ({ ...prev, [sample[1].id]: "gift" }));
    if (sample[2]) setPriceAlerts((prev) => ({ ...prev, [sample[2].id]: true }));
  };

  const handleQuickSave = (id) => {
    setSavedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleRemove = (id) => {
    setSavedIds((prev) => prev.filter((itemId) => itemId !== id));
  };

  const handleCycleTag = (id) => {
    setItemTags((prev) => {
      const current = prev[id];
      const idx = PRIORITY_OPTIONS.findIndex((opt) => opt.id === current);
      const nextOpt = PRIORITY_OPTIONS[(idx + 1) % PRIORITY_OPTIONS.length];
      return { ...prev, [id]: nextOpt.id };
    });
  };

  const handleToggleAlert = (id) => {
    setPriceAlerts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCart = (product) => {
    if (product.inStock === false) return;
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const handleAddAllToCart = () => {
    visibleProducts.forEach((product) => {
      if (product.inStock !== false) addToCart(product);
    });
  };

  const handleShareWishlist = async () => {
    const lines = [
      `My MyStore Wishlist (${savedProducts.length} items):`,
      ...savedProducts.map((p) => `• ${p.name} — ${formatPKR(p.price)}`),
      `Total: ${formatPKR(totalValue)}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <main className="app-main page-section">
      <div className="container stack-md">
        {/* Header */}
        <div
          className="catalog-header"
          style={{ alignItems: "flex-end", marginBottom: 8 }}
        >
          <div>
            <span className="hero-tag" style={{ marginBottom: 10 }}>
              Smart Wishlist Hub
            </span>
            <h1 className="section-title" style={{ fontSize: 30 }}>
              Saved Items ({savedProducts.length})
            </h1>
            <p style={{ fontSize: 14, color: "var(--ink-muted)", marginTop: 4 }}>
              Priority tags, price-drop alerts, free delivery meter, and WhatsApp sharing.
            </p>
          </div>

          {savedProducts.length > 0 && (
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={handleShareWishlist}
                className="btn-secondary-pro"
              >
                {copied ? <Check size={15} /> : <Share2 size={15} />}
                <span>{copied ? "Copied for WhatsApp!" : "Share List"}</span>
              </button>
              <button
                type="button"
                onClick={handleAddAllToCart}
                className="btn-primary-pro"
              >
                <ShoppingBag size={16} />
                <span>Add Visible to Cart</span>
              </button>
            </div>
          )}
        </div>

        {/* Empty State + Quick Starter Picks */}
        {savedProducts.length === 0 ? (
          <div className="stack-md">
            <div
              className="panel-card"
              style={{
                textAlign: "center",
                padding: "48px 24px",
                background:
                  "linear-gradient(180deg, #ffffff 0%, #fafaf9 100%)",
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 999,
                  background: "#fff1f2",
                  color: "#e11d48",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                }}
              >
                <Heart size={28} />
              </div>
              <h2
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "var(--ink-primary)",
                  marginBottom: 8,
                }}
              >
                Your wishlist is ready for your first picks
              </h2>
              <p
                style={{
                  fontSize: 14,
                  color: "var(--ink-muted)",
                  maxWidth: 480,
                  margin: "0 auto 22px",
                  lineHeight: 1.6,
                }}
              >
                Save items from the catalog or load a starter list below to test
                priority tags, price-drop alerts, and the Rs. 5,000 free delivery tracker.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: 12,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="button"
                  onClick={handleLoadSample}
                  className="btn-primary-pro"
                >
                  <Wand2 size={16} />
                  <span>Load Sample Wishlist</span>
                </button>
                <Link to="/" className="btn-secondary-pro">
                  <span>Explore Marketplace</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {recommendedProducts.length > 0 && (
              <section>
                <div className="catalog-header" style={{ marginBottom: 14 }}>
                  <h3 className="section-title" style={{ fontSize: 19 }}>
                    Quick-Save Popular Picks
                  </h3>
                </div>
                <div className="products-grid">
                  {recommendedProducts.map((product) => (
                    <article key={product.id} className="product-card">
                      <Link to={`/product/${product.id}`} className="product-media">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="product-img"
                          loading="lazy"
                        />
                      </Link>
                      <div className="product-body">
                        <span className="product-category" style={{ marginBottom: 6 }}>
                          {product.category}
                        </span>
                        <Link to={`/product/${product.id}`} className="product-title">
                          {product.name}
                        </Link>
                        <div className="product-footer">
                          <span className="price-current">
                            {formatPKR(product.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuickSave(product.id)}
                            className="btn-dark"
                          >
                            <Heart size={14} />
                            <span>Save</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          <>
            {/* Smart Insights Bar */}
            <section
              className="panel-card"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 20,
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ fontSize: 12, color: "var(--ink-muted)", fontWeight: 600 }}>
                  WISHLIST TOTAL
                </div>
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: "var(--ink-primary)",
                  }}
                >
                  {formatPKR(totalValue)}
                </div>
                {totalSavings > 0 && (
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      fontSize: 12,
                      fontWeight: 700,
                      color: "var(--success)",
                      marginTop: 4,
                    }}
                  >
                    <Sparkles size={13} />
                    <span>Saving {formatPKR(totalSavings)} on discounts</span>
                  </div>
                )}
              </div>

              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 12,
                    fontWeight: 600,
                    marginBottom: 8,
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <Truck size={14} />
                    {amountToFreeDelivery === 0
                      ? "Unlocked Free Delivery!"
                      : `${formatPKR(amountToFreeDelivery)} away from Free Delivery`}
                  </span>
                  <span style={{ color: "var(--brand-accent)" }}>
                    {deliveryProgress}%
                  </span>
                </div>
                <div
                  style={{
                    height: 8,
                    borderRadius: 999,
                    background: "var(--bg-subtle)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${deliveryProgress}%`,
                      background:
                        amountToFreeDelivery === 0
                          ? "var(--success)"
                          : "var(--brand-accent)",
                      borderRadius: 999,
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  onClick={() => {
                    setSavedIds([]);
                    setItemTags({});
                    setPriceAlerts({});
                  }}
                  className="btn-secondary-pro"
                  style={{ fontSize: 13 }}
                >
                  <Trash2 size={14} />
                  <span>Clear All</span>
                </button>
              </div>
            </section>

            {/* Filter & Sort Controls */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div className="category-pills">
                {[
                  { id: "all", label: "All Items" },
                  { id: "drops", label: "Price Drops" },
                  { id: "budget", label: "Under Rs. 3,000" },
                  { id: "alerts", label: "Drop Alerts" },
                  { id: "must-buy", label: "Must Buy" },
                  { id: "gift", label: "Gift Ideas" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`category-pill ${filter === tab.id ? "active" : ""}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="form-control"
                style={{ width: "auto", minWidth: 180, padding: "8px 12px" }}
                aria-label="Sort wishlist items"
              >
                <option value="default">Sort: Recently Saved</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>

            {/* Product Grid */}
            {visibleProducts.length === 0 ? (
              <div className="panel-card" style={{ textAlign: "center", padding: 36 }}>
                <p style={{ fontSize: 14, color: "var(--ink-muted)" }}>
                  No saved items match this filter yet.
                </p>
                <button
                  type="button"
                  onClick={() => setFilter("all")}
                  className="btn-secondary-pro"
                  style={{ marginTop: 14 }}
                >
                  Show All Saved Items
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {visibleProducts.map((product) => {
                  const isAdded = addedId === product.id;
                  const soldOut = product.inStock === false;
                  const alertOn = Boolean(priceAlerts[product.id]);
                  const discountPct =
                    product.originalPrice > product.price
                      ? Math.round(
                          ((product.originalPrice - product.price) /
                            product.originalPrice) *
                            100
                        )
                      : 0;

                  const tagMeta =
                    PRIORITY_OPTIONS.find(
                      (opt) => opt.id === itemTags[product.id]
                    ) || null;
                  const TagIcon = tagMeta?.icon || Tag;

                  return (
                    <article key={product.id} className="product-card">
                      <div className="product-media-wrap">
                        <Link
                          to={`/product/${product.id}`}
                          className="product-media"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="product-img"
                            loading="lazy"
                          />
                        </Link>

                        {discountPct > 0 && (
                          <span
                            className="product-badge"
                            style={{
                              background: "#dcfce7",
                              color: "#166534",
                              borderColor: "#bbf7d0",
                            }}
                          >
                            -{discountPct}% OFF
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => handleRemove(product.id)}
                          aria-label={`Remove ${product.name} from wishlist`}
                          title="Remove from wishlist"
                          className="product-save-btn is-saved"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="product-body">
                        <div className="product-meta">
                          <span className="product-category">
                            {product.category}
                          </span>

                          <div style={{ display: "flex", gap: 6 }}>
                            <button
                              type="button"
                              onClick={() => handleToggleAlert(product.id)}
                              title="Toggle price drop alert"
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 4,
                                padding: "3px 8px",
                                borderRadius: 999,
                                border: "none",
                                fontSize: 11,
                                fontWeight: 700,
                                cursor: "pointer",
                                background: alertOn ? "#fef3c7" : "#f3f4f6",
                                color: alertOn ? "#b45309" : "#6b7280",
                              }}
                            >
                              <Bell size={11} />
                              <span>{alertOn ? "Alert On" : "Alert"}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleCycleTag(product.id)}
                              title="Click to change priority tag"
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 4,
                                padding: "3px 8px",
                                borderRadius: 999,
                                border: "none",
                                fontSize: 11,
                                fontWeight: 700,
                                cursor: "pointer",
                                background: tagMeta ? tagMeta.bg : "#f3f4f6",
                                color: tagMeta ? tagMeta.color : "#6b7280",
                              }}
                            >
                              <TagIcon size={11} />
                              <span>{tagMeta ? tagMeta.label : "Tag"}</span>
                            </button>
                          </div>
                        </div>

                        <Link
                          to={`/product/${product.id}`}
                          className="product-title"
                        >
                          {product.name}
                        </Link>

                        {product.vendor && (
                          <div className="product-vendor">{product.vendor}</div>
                        )}

                        <div className="product-footer">
                          <div className="product-pricing">
                            <span className="price-current">
                              {formatPKR(product.price)}
                            </span>
                            {product.originalPrice > product.price && (
                              <span className="price-old">
                                {formatPKR(product.originalPrice)}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            disabled={soldOut}
                            onClick={() => handleAddToCart(product)}
                            className={`btn-dark ${isAdded ? "is-added" : ""}`}
                          >
                            {isAdded ? (
                              <>
                                <Check size={14} />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <ShoppingBag size={14} />
                                <span>{soldOut ? "Sold Out" : "Add"}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
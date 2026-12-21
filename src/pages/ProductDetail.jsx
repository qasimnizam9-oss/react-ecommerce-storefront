import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  ShieldCheck,
  CheckCircle2,
  ShoppingBag,
  Store,
  Truck,
  Plus,
  Minus,
  Check,
  HelpCircle,
} from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import { formatPKR } from "../utils/formatPrice";
import ProductCard from "../components/ProductCard";
import CityEtaEstimator from "../components/CityEtaEstimator";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find((item) => String(item.id) === String(id));

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [imgSrc, setImgSrc] = useState(product?.image || FALLBACK_IMAGE);
  const timerRef = useRef(null);

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
    setImgSrc(product?.image || FALLBACK_IMAGE);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id, product?.image]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!product) {
    return (
      <main className="app-main page-section">
        <div className="container" style={{ maxWidth: 640 }}>
          <div className="panel-card" style={{ textAlign: "center", padding: 44 }}>
            <h1 className="section-title">Product Not Found</h1>
            <p style={{ fontSize: 14, color: "var(--ink-muted)", marginTop: 8 }}>
              The item you are looking for may have been removed or the link is invalid.
            </p>
            <div style={{ marginTop: 22 }}>
              <Link to="/" className="btn-primary-pro">
                Return to Catalog
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const isOutOfStock = product.inStock === false;
  const hasDiscount =
    typeof product.originalPrice === "number" &&
    product.originalPrice > product.price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : null;

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity);
    setAdded(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setAdded(false);
    }, 1200);
  };

  return (
    <main className="app-main page-section">
      <div className="container">
        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: 14,
            fontWeight: 600,
            color: "var(--ink-secondary)",
            marginBottom: 20,
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Catalog</span>
        </Link>

        {/* Product Showcase */}
        <section className="detail-card">
          <div
            style={{
              aspectRatio: "1 / 1",
              borderRadius: 18,
              overflow: "hidden",
              background: "var(--bg-subtle)",
              position: "relative",
              border: "1px solid var(--border-light)",
            }}
          >
            {(discountPercent || product.badge) && (
              <span className="product-badge">
                {discountPercent ? `${discountPercent}% off` : product.badge}
              </span>
            )}
            <img
              src={imgSrc}
              alt={product.name}
              onError={() => setImgSrc(FALLBACK_IMAGE)}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  color: "var(--brand-accent-hover)",
                }}
              >
                {product.category}
              </span>

              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 12,
                  fontWeight: 700,
                  color: isOutOfStock ? "var(--danger)" : "var(--success)",
                }}
              >
                <CheckCircle2 size={15} />
                <span>{isOutOfStock ? "Out of Stock" : "In Stock"}</span>
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
                fontWeight: 800,
                color: "var(--ink-primary)",
                marginTop: 8,
                lineHeight: 1.2,
              }}
            >
              {product.name}
            </h1>

            {product.vendor && (
              <p
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 13,
                  color: "var(--ink-muted)",
                  marginTop: 10,
                }}
              >
                <Store size={14} />
                <span>
                  Sold by{" "}
                  <strong style={{ color: "var(--ink-primary)" }}>{product.vendor}</strong>
                </span>
              </p>
            )}

            {typeof product.rating === "number" && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 12,
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    color: "var(--promo-amber)",
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                >
                  <Star size={15} fill="currentColor" />
                  <span style={{ color: "var(--ink-primary)" }}>
                    {product.rating.toFixed(1)}
                  </span>
                </span>
                {product.reviews ? (
                  <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                    ({product.reviews} verified ratings)
                  </span>
                ) : null}
              </div>
            )}

            {/* Price Block */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 12,
                marginTop: 22,
              }}
            >
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: "var(--ink-primary)",
                }}
              >
                {formatPKR(product.price)}
              </span>
              {hasDiscount && (
                <span
                  style={{
                    fontSize: 16,
                    color: "var(--ink-muted)",
                    textDecoration: "line-through",
                  }}
                >
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>

            {product.description && (
              <p
                style={{
                  fontSize: 14,
                  color: "var(--ink-secondary)",
                  marginTop: 16,
                  lineHeight: 1.65,
                }}
              >
                {product.description}
              </p>
            )}

            {/* Quantity & Add to Cart */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginTop: 24,
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  border: "1px solid var(--border-light)",
                  borderRadius: 12,
                  background: "var(--bg-surface)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={isOutOfStock || quantity <= 1}
                  aria-label="Decrease quantity"
                  style={{
                    padding: "10px 12px",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--ink-primary)",
                  }}
                >
                  <Minus size={15} />
                </button>
                <span
                  style={{
                    minWidth: 36,
                    textAlign: "center",
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  disabled={isOutOfStock}
                  aria-label="Increase quantity"
                  style={{
                    padding: "10px 12px",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--ink-primary)",
                  }}
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="btn-primary-pro"
                style={{ flex: 1, minWidth: 200, justifyContent: "center" }}
              >
                {added ? (
                  <>
                    <Check size={17} />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={17} />
                    <span>
                      {isOutOfStock
                        ? "Out of Stock"
                        : `Add to Cart • ${formatPKR(product.price * quantity)}`}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* City ETA & COD Estimator */}
            <div style={{ marginTop: 18 }}>
              <CityEtaEstimator compact />
            </div>

            {/* Delivery & Seller Assurance */}
            <div
              style={{
                marginTop: 20,
                paddingTop: 16,
                borderTop: "1px solid var(--border-light)",
                display: "grid",
                gap: 10,
                fontSize: 12.5,
                color: "var(--ink-secondary)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Truck
                  size={15}
                  style={{ color: "var(--brand-accent-hover)", flexShrink: 0 }}
                />
                <span>
                  Free delivery across Pakistan above {formatPKR(5000)}; otherwise{" "}
                  {formatPKR(250)} standard shipping.
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <ShieldCheck
                  size={15}
                  style={{ color: "var(--success)", flexShrink: 0 }}
                />
                <span>
                  Cash on Delivery available with verified store quality check.
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <HelpCircle
                  size={15}
                  style={{ color: "var(--promo-amber)", flexShrink: 0 }}
                />
                <Link
                  to="/help#support-form"
                  style={{
                    color: "var(--brand-accent-hover)",
                    fontWeight: 600,
                    textDecoration: "underline",
                  }}
                >
                  Missing item or return policy (24h support SLA)
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section style={{ marginTop: 48 }}>
            <div className="catalog-header">
              <h2 className="section-title">More in {product.category}</h2>
            </div>
            <div className="products-grid">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
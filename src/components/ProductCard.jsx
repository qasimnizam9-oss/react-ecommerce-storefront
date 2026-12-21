import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingBag, Store, Check, Heart, Sparkles } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPKR } from "../utils/formatPrice";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.image || FALLBACK_IMAGE);
  const timerRef = useRef(null);

  useEffect(() => {
    setImgSrc(product.image || FALLBACK_IMAGE);
  }, [product.image]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const isOutOfStock = product.inStock === false;
  const hasDiscount =
    typeof product.originalPrice === "number" &&
    product.originalPrice > product.price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;

    addToCart(product);
    setAdded(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setAdded(false);
    }, 1200);
  };

  const handleToggleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved((prev) => !prev);
  };

  const productUrl = `/product/${product.id}`;
  const highlightText =
    product.highlight ||
    (product.price >= 5000 ? "Eligible for free delivery" : "Cash on Delivery available");

  return (
    <article className={`product-card ${added ? "is-just-added" : ""}`}>
      <div className="product-media-wrap">
        <Link to={productUrl} className="product-media">
          {(discountPercent || product.badge) && (
            <span className="product-badge">
              {discountPercent ? `${discountPercent}% off` : product.badge}
            </span>
          )}

          <img
            src={imgSrc}
            alt={product.name}
            loading="lazy"
            onError={() => setImgSrc(FALLBACK_IMAGE)}
            className="product-img"
          />
        </Link>

        <button
          type="button"
          onClick={handleToggleSave}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          title={saved ? "Saved" : "Save item"}
          className={`product-save-btn ${saved ? "is-saved" : ""}`}
        >
          <Heart size={15} fill={saved ? "currentColor" : "none"} />
        </button>

        <div className="product-quick-strip" aria-hidden="true">
          <Sparkles size={12} />
          <span>{highlightText}</span>
        </div>
      </div>

      <div className="product-body">
        <div className="product-meta">
          <span className="product-category">{product.category}</span>

          {typeof product.rating === "number" && (
            <span
              className="product-rating"
              aria-label={`Rated ${product.rating} out of 5`}
            >
              <Star size={13} fill="currentColor" />
              <span>{product.rating.toFixed(1)}</span>
              {product.reviews ? (
                <span className="product-reviews">({product.reviews})</span>
              ) : null}
            </span>
          )}
        </div>

        <Link to={productUrl} className="product-title">
          {product.name}
        </Link>

        {product.vendor && (
          <p className="product-vendor">
            <Store size={13} />
            <span>{product.vendor}</span>
          </p>
        )}

        <div className="product-footer">
          <div className="product-pricing">
            <span className="price-current">{formatPKR(product.price)}</span>
            {hasDiscount && (
              <span className="price-old">{formatPKR(product.originalPrice)}</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`btn-dark ${added ? "is-added" : ""}`}
            disabled={isOutOfStock}
          >
            {added ? (
              <>
                <Check size={14} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} />
                <span>{isOutOfStock ? "Sold out" : "Add"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
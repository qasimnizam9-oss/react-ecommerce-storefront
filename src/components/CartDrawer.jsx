import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Store,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatPKR } from "../utils/formatPrice";

export default function CartDrawer() {
  const {
    cart,
    isOpen,
    setIsOpen,
    updateQty,
    removeFromCart,
    totalItems,
    subtotal,
    shippingFee,
    freeShippingThreshold,
    totalPrice,
  } = useCart();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  if (!isOpen) return null;

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const progress =
    freeShippingThreshold > 0
      ? Math.min(100, (subtotal / freeShippingThreshold) * 100)
      : 100;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      setIsOpen(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <aside className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-slate-900" />
            <h2 className="text-base font-bold text-slate-900">Your Cart</h2>
            {totalItems > 0 && (
              <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-slate-100 text-slate-700">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-full text-gray-500 hover:text-slate-900 transition cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        {cart.length > 0 && (
          <div className="px-5 py-3 bg-slate-50 border-b border-gray-200">
            <p className="text-xs font-medium text-slate-700 mb-2">
              {remainingForFreeShipping === 0
                ? "Free delivery unlocked across Pakistan."
                : `Add ${formatPKR(remainingForFreeShipping)} more for free delivery`}
            </p>
            <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-slate-900 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-gray-100">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-semibold text-slate-900">Your cart is empty</p>
              <p className="text-sm text-gray-500 mt-1 max-w-xs">
                Browse clothing, shoes, electronics, and cosmetics to add items.
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="mt-5 px-5 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-indigo-600 transition cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 py-4 first:pt-1 last:pb-1">
                <Link
                  to={`/product/${item.id}`}
                  onClick={() => setIsOpen(false)}
                  className="w-20 h-20 rounded-xl bg-gray-100 overflow-hidden shrink-0 border border-gray-200"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${item.id}`}
                      onClick={() => setIsOpen(false)}
                      className="font-semibold text-sm text-slate-900 hover:text-indigo-600 truncate"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 text-gray-400 hover:text-red-600 transition cursor-pointer"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {item.vendor && (
                    <p className="inline-flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                      <Store className="w-3 h-3" />
                      <span>{item.vendor}</span>
                    </p>
                  )}

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-gray-200 rounded-lg bg-white">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        className="p-1.5 hover:bg-gray-100 text-gray-700 rounded-l-lg cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-semibold w-7 text-center text-slate-900">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="p-1.5 hover:bg-gray-100 text-gray-700 rounded-r-lg cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-slate-900">
                      {formatPKR(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout CTA */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-gray-200 bg-slate-50 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Charges</span>
                <span className="font-medium text-slate-900">
                  {shippingFee === 0 ? "Free" : formatPKR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base text-slate-900 pt-2.5 border-t border-gray-200">
                <span>Total (PKR)</span>
                <span>{formatPKR(totalPrice)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-indigo-600 transition shadow-xs"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
import React, { useMemo, useState } from "react";
import { useAppContext } from "../context/AppContext";
import VariantSelectorModal from "./VariantSelectorModal";

const ProductCard = ({ product }) => {
  const { currency, addToCart, removeFromCart, cartItems, navigate } = useAppContext();
  const [showModal, setShowModal] = useState(false);

  const isOutOfStock = !product.inStock;

  // Variants
  const variants = product.variants || [];
  const defaultVariant = variants[0];

  // 🔥 Pricing helpers
  const minOffer = variants.length
    ? Math.min(...variants.map(v => v.offerPrice || 0))
    : 0;

  const minMrp = variants.length
    ? Math.min(...variants.map(v => v.price || 0))
    : 0;

  const discountPercent =
    minMrp > minOffer && minMrp > 0
      ? Math.round(((minMrp - minOffer) / minMrp) * 100)
      : 0;

  // 🔥 Cart quantity for THIS product (sum of variants)
  const quantity = useMemo(() => {
    if (!cartItems) return 0;
    // support both shapes:
    // 1) { [productId]: [{variant, qty}] }
    // 2) [{ productId, variant, qty }]
    if (Array.isArray(cartItems)) {
      return cartItems
        .filter(i => i.productId === product._id)
        .reduce((acc, i) => acc + (i.qty || 0), 0);
    } else {
      const list = cartItems[product._id] || [];
      return list.reduce((acc, i) => acc + (i.qty || 0), 0);
    }
  }, [cartItems, product._id]);

  const handleAdd = (e) => {
    e.stopPropagation();
    if (!variants.length) return;

    if (variants.length > 1) {
      setShowModal(true);
    } else {
      addToCart(product._id, defaultVariant, 1);
    }
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    if (variants.length > 1) {
      setShowModal(true);
    } else {
      addToCart(product._id, defaultVariant, 1);
    }
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    if (!variants.length) return;

    // remove from default variant for single-variant items
    if (variants.length === 1) {
      removeFromCart(product._id, defaultVariant, 1);
    } else {
      // For multi-variant, open modal to choose which variant to reduce
      setShowModal(true);
    }
  };
  return (
    <>
      <div
        className={`relative group bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden cursor-pointer 
        hover:shadow-xl hover:scale-[1.02] transition duration-300
        ${isOutOfStock ? "opacity-60 pointer-events-none" : ""}`}
        onClick={() => {
          if (!isOutOfStock) {
            navigate(`/menu/${product.category}/${product._id}`);
            window.scrollTo(0, 0);
          }
        }}
      >
        {/* 🖼️ Image */}
        {/* <div className="relative w-full h-[170px] overflow-hidden"> */}
        <div className="relative w-full h-[140px] sm:h-[160px] md:h-[180px] overflow-hidden">
          {/* <img
            src={product.image?.[0] || "/placeholder.png"}
            alt={product.name}
            className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
          /> */}
          {/* <img
            src={product.image?.[0] || "/placeholder.png"}
            alt={product.name}
            className="w-full h-full object-contain"
          /> */}
          <img
    src={product.image?.[0] || "/placeholder.png"}
    alt={product.name}
    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
  />

          {/* 🟢 Veg / 🔴 Non-veg */}
          {/* {product.isVeg !== undefined && (
            <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-1.5 py-1 rounded">
              <div
                className={`w-3 h-3 rounded-sm border ${
                  product.isVeg ? "border-green-600" : "border-red-600"
                } flex items-center justify-center`}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    product.isVeg ? "bg-green-600" : "bg-red-600"
                  }`}
                />
              </div>
            </div>
          )} */}
          {product.foodType && (
            <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-1.5 py-1 rounded">
              <div
                className={`w-3 h-3 rounded-sm border flex items-center justify-center ${product.foodType === "veg"
                    ? "border-green-600"
                    : product.foodType === "non-veg"
                      ? "border-red-600"
                      : "border-blue-600"
                  }`}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full ${product.foodType === "veg"
                      ? "bg-green-600"
                      : product.foodType === "non-veg"
                        ? "bg-red-600"
                        : "bg-blue-600"
                    }`}
                />
              </div>
            </div>
          )}

          {/* ⚡ Fast Delivery */}
          {product.fastDelivery && (
            <div className="absolute top-2 right-2 text-[10px] bg-black/70 text-white px-2 py-1 rounded">
              ⚡ 10–15 mins
            </div>
          )}

          {/* 💸 Discount Badge */}
          {discountPercent > 0 && (
            <div className="absolute bottom-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded-md font-semibold">
              {discountPercent}% OFF
            </div>
          )}
        </div>

        {/* 📦 Content */}
        <div className="p-3 space-y-1">
          {/* Name */}
          <p className="text-white font-semibold text-sm sm:text-base truncate">
            {product.name}
          </p>

          {/* Category */}
          <p className="text-gray-400 text-xs capitalize">
            {product.category}
          </p>

          {/* Price + Actions */}
          <div className="flex items-center justify-between mt-3">
            {/* 💰 Price */}
            <div>
              {variants.length ? (
                <>
                  <p className="text-white font-semibold text-sm">
                    {currency}
                    {minOffer}
                    {variants.length > 1 && (
                      <span className="text-gray-400 text-xs ml-1">(from)</span>
                    )}
                  </p>

                  {variants.length === 1 &&
                    defaultVariant?.price > defaultVariant?.offerPrice && (
                      <p className="text-gray-500 text-xs line-through">
                        {currency}
                        {defaultVariant.price}
                      </p>
                    )}
                </>
              ) : (
                <p className="text-gray-500 text-xs">No price</p>
              )}
            </div>

            {/* 🛒 ACTION: Stepper or ADD */}
            {quantity > 0 ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 bg-white text-black rounded-lg px-2 py-1"
              >
                <button
                  onClick={handleDecrement}
                  className="w-6 h-6 flex items-center justify-center font-bold"
                >
                  −
                </button>

                <span className="text-sm font-semibold min-w-[18px] text-center">
                  {quantity}
                </span>

                <button
                  onClick={handleIncrement}
                  className="w-6 h-6 flex items-center justify-center font-bold"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                onClick={handleAdd}
                disabled={!variants.length || isOutOfStock}
                className="bg-white text-black px-3 sm:px-4 py-1 rounded-lg text-xs sm:text-sm font-semibold hover:bg-gray-200 transition disabled:opacity-50"
              >
                ADD
              </button>
            )}
          </div>
        </div>

        {/* ❌ Out of Stock */}
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/70">
            <span className="text-white font-semibold text-sm">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* 🔥 Variant Modal */}
      {showModal && (
        <VariantSelectorModal
          product={product}
          onClose={() => setShowModal(false)}
          onAdd={(productId, variant, qty) => {
            addToCart(productId, variant, qty);
          }}
          onRemove={(productId, variant, qty) => {
            removeFromCart(productId, variant, qty);
          }}
        />
      )}
    </>
  );
};

export default ProductCard;

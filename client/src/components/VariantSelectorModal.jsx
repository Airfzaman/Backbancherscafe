import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { useAppContext } from "../context/AppContext";

const VariantSelectorModal = ({ product, onClose, onAdd }) => {
  const { currency } = useAppContext();

  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (product?.variants?.length) {
      setSelectedVariant(product.variants[0]);
    }

    setTimeout(() => setAnimate(true), 50); // animation trigger
  }, [product]);

  const handleAdd = () => {
    if (!selectedVariant) return;
    onAdd(product._id, selectedVariant, quantity);
    onClose();
  };

  const modalContent = (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full sm:max-w-md bg-gray-900 border border-gray-800 rounded-t-2xl sm:rounded-2xl p-5 space-y-5 transition-all duration-300
        ${animate ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"}`}
      >

        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-800 pb-3">
          <p className="text-lg font-semibold text-white">
            Choose Variant
          </p>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-800"
          >
            ✕
          </button>
        </div>

        {/* Product */}
        <div className="flex gap-3 items-center">
          <img
            src={product.image?.[0]}
            className="w-12 h-12 rounded-lg object-cover border border-gray-700"
          />
          <div>
            <p className="text-white font-medium">{product.name}</p>
            <p className="text-xs text-gray-500">{product.category}</p>
          </div>
        </div>

        {/* Variants */}
        {/*<div className="space-y-3"> */}
        <div
  className={`space-y-3 ${
    product.variants.length > 3
      ? "max-h-60 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-700"
      : ""
  }`}
>
        
          {product.variants.map((variant, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedVariant(variant)}
              className={`flex items-center gap-4 p-3 rounded-xl border cursor-pointer transition
              ${
                selectedVariant?.label === variant.label
                  ? "border-white bg-gray-800"
                  : "border-gray-800 bg-gray-800/50 hover:bg-gray-800"
              }`}
            >
              <img
                src={product.image?.[0]}
                className="w-14 h-14 rounded-lg object-cover border border-gray-700"
              />

              <div className="flex-1">
                <p className="text-white text-sm">{variant.label}</p>

                <div className="flex gap-2 mt-1">
                  <span className="text-white font-semibold">
                    {currency}{variant.offerPrice}
                  </span>

                  {variant.price > variant.offerPrice && (
                    <span className="line-through text-gray-500 text-xs">
                      {currency}{variant.price}
                    </span>
                  )}
                </div>
              </div>

              {/* Selected Indicator */}
              {selectedVariant?.label === variant.label && (
                <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-black text-xs">
                  ✓
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quantity */}
        <div className="flex items-center justify-between border-t border-gray-800 pt-4">
          <p className="text-gray-400 text-sm">Quantity</p>

          <div className="flex items-center gap-3 bg-gray-800 px-3 py-1 rounded-lg">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="text-white text-lg"
            >
              −
            </button>

            <span className="text-white">{quantity}</span>

            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="text-white text-lg"
            >
              +
            </button>
          </div>
        </div>

        {/* Sticky Bottom */}
        <div className="pt-2">
          <button
            onClick={handleAdd}
            className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Add to Cart • {currency}
            {selectedVariant ? selectedVariant.offerPrice * quantity : 0}
          </button>
        </div>

      </div>
    </div>
  );

  return ReactDOM.createPortal(
    modalContent,
    document.getElementById("modal-root")
  );
};

export default VariantSelectorModal;

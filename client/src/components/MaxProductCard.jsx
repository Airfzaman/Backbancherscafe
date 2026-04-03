import React, { useState } from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import MaxVariantSelectorModal from "./MaxVariantSelectorModal";
import { useLocation } from "react-router-dom";

const ProductCard = ({ product }) => {
  const {
    currency,
    addToCart,
    removeFromCart,
    cartItems,
    navigate,
  } = useAppContext();

  const location = useLocation();
  const isMaxSeller = location.pathname.includes("/maxsaver");

  const unitList = isMaxSeller ? product.bulkUnits : product.retailUnits;
  const [showModal, setShowModal] = useState(false);

  const discount = unitList[0]?.discountPercent;

  return product && (
    <div
      onClick={() => {
        navigate(`/products/${product.category.toLowerCase()}/${product._id}`);
        scrollTo(0, 0);
      }}
      className="relative border border-gray-300 rounded-lg bg-white p-3 sm:p-4 w-full max-w-[240px] sm:max-w-[260px] mx-auto hover:shadow-md transition-shadow duration-300"
    >
      {/* 🔻 Discount Ribbon */}
      {discount > 0 && (
        <div className="absolute top-2 left-2 z-10">
          <div className="ribbon text-white text-[10px] sm:text-xs font-bold px-2 py-1 text-center">
            {discount}% OFF
          </div>
        </div>
      )}

      {/* 🖼️ Product Image */}
      <div className="group cursor-pointer flex items-center justify-center">
        <img
          className="group-hover:scale-105 transition-transform duration-200 w-24 sm:w-32 object-contain"
          src={product.image[0]}
          alt={product.name}
        />
      </div>

      {/* 📦 Product Content */}
      <div className="text-gray-600 text-xs sm:text-sm mt-3 space-y-1">
        <p className="text-gray-800 font-semibold text-sm sm:text-base truncate">
          {product.name}
        </p>
        <p className="capitalize text-[11px] sm:text-xs">{product.category}</p>

        {/* ⭐ Ratings */}
        <div className="flex items-center gap-1">
          {Array(5).fill('').map((_, i) => (
            <img
              key={i}
              className="w-3 sm:w-4"
              src={i < 4 ? assets.star_icon : assets.star_dull_icon}
              alt=""
            />
          ))}
          <p className="text-[11px] sm:text-xs text-gray-500">(4)</p>
        </div>

        <div className="text-gray-700 text-xs sm:text-sm">
          {unitList[0]?.label}
        </div>

        {/* 💰 Price + 🛒 Add-to-Cart */}
        <div className="flex items-center justify-between mt-3">
          {/* 💰 Price */}
          <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-semibold">
            <span className="text-primary">
              {currency}{unitList[0]?.sellingPrice}
            </span>
            <span className="text-gray-400 line-through text-xs sm:text-sm font-normal">
              {currency}{unitList[0]?.price}
            </span>
          </div>

          {/* 🛒 Add Button */}
          <div onClick={(e) => e.stopPropagation()}>
            <button
              className="relative border border-green-600 text-green-700 rounded-md px-4 py-1 bg-green-50 text-sm font-semibold hover:bg-green-100 transition"
              onClick={(e) => {
                e.stopPropagation();
                if (unitList.length === 1) {
                  addToCart(product._id, unitList[0]);
                } else {
                  setShowModal(true);
                }
              }}
            >
              ADD

              {unitList.length > 1 && (
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-white px-1 text-[10px] text-gray-500 whitespace-nowrap">
                  {unitList.length} options
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 🧊 Modal for Variant Selection */}
      {showModal && (
        <MaxVariantSelectorModal
          product={product}
          unitList={unitList} // 🔁 Pass unitList here
          onClose={() => setShowModal(false)}
          onAdd={(id, unit) => {
            addToCart(id, unit);
            setShowModal(false);
          }}
        />
      )}
    </div>
  );
};

export default ProductCard;

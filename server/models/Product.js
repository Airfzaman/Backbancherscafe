// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema({
//     name: {type: String, required: true },
//     description: {type: Array, required: true},
//     price: {type: Number, required: true },
//     offerPrice: {type: Number, required: true },
//     quantity: {
//     value: { type: Number, required: true }, // e.g., 500
//     unit: { type: String, enum: ['g', 'kg', 'ml', 'l', 'piece'], required: true },
//   },
//     image: {type: Array, required: true },
//     category: {type: String, required: true },
//     inStock: {type: Boolean, default: true },
// }, { timestamps: true})

// const Product = mongoose.models.product || mongoose.model('product', productSchema)

// export default Product


// import mongoose from "mongoose";

// // Reusable unit schema
// const unitSchema = new mongoose.Schema({
//   label: { type: String, required: true },           // e.g., "1kg", "5kg"
//   factor: { type: Number, required: true },          // multiplier from base (1kg = 1, 500g = 0.5)
//   price: { type: Number, required: true },           // Original price
//   discountPercent: { type: Number, default: 0 },     // Custom discount %
//   discount: { type: Number, required: true },        // ₹ discount
//   sellingPrice: { type: Number, required: true }     // Final price after discount
// }, { _id: false }); // Disable _id for cleaner subdocuments

// const productSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   description: { type: [String], required: true },

//   // Optional default price for search/list views
//   price: { type: Number, required: true },
//   offerPrice: { type: Number, required: true },

//   quantity: {
//     value: { type: Number, required: true },
//     unit: { type: String, enum: ['g', 'kg', 'ml', 'l', 'piece'], required: true },
//   },

//   image: { type: [String], required: true },
//   category: { type: String, required: true },
//   inStock: { type: Boolean, default: true },

//   // New Fields
//   basePrice: { type: Number },                    // Price per 1kg (for calculations)
//   discountPercent: { type: Number, default: 0 },  // Base discount

//   retailUnits: [unitSchema],                      // 250g, 500g, 1kg
//   bulkUnits: [unitSchema],                        // 5kg, 10kg, 25kg, 50kg

// }, { timestamps: true });

// const Product = mongoose.models.product || mongoose.model('product', productSchema);

// export default Product;


// import mongoose from "mongoose";
// // const mongoose = require('mongoose');

// const quantitySchema = new mongoose.Schema({
//     unit: { type: String, required: true },
//     value: { type: Number, required: true },
// });

// const unitPriceSchema = new mongoose.Schema({
//     label: { type: String, required: true },
//     quantity: { type: quantitySchema, required: true },
//     price: { type: Number, required: true },
//     discountPercent: { type: Number, required: true },
//     discount: { type: Number, required: true },
//     sellingPrice: { type: Number, required: true },
// });

// const productSchema = new mongoose.Schema({
//     name: { type: String, required: true },
//     description: [{ type: String }],
//     category: { type: String, required: true },
//     basePrice: { type: Number, required: true },
//     discountPercent: { type: Number, required: true },
//     retailUnits: [unitPriceSchema],
//     bulkUnits: [unitPriceSchema],
//     inStock: { type: Boolean, default: true }, // ✅ Add this line

//     image: {type: Array, required: true },
// }, { timestamps: true });
// const Product = mongoose.models.product || mongoose.model('product', productSchema);
// // module.exports = mongoose.model('Product', productSchema);
// export default Product;


// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true },

//     description: [{ type: String }],

//     category: { type: String, required: true, lowercase: true },

//     // ✅ Simple pricing (main)
//     price: { type: Number, required: true },
//     offerPrice: { type: Number },

//     // ✅ Variants (optional)
//     variants: [
//       {
//         label: String, // "Half", "Full", "1 Plate"
//         price: Number,
//         offerPrice: Number,
//       },
//     ],

//     // ✅ Food specific (very useful)
//     isVeg: { type: Boolean, default: false },
//     isBestSeller: { type: Boolean, default: false },

//     // ✅ Stock
//     inStock: { type: Boolean, default: true },

//     // ✅ Images
//     image: [{ type: String, required: true }],

//     // ✅ Ratings (future use)
//     rating: { type: Number, default: 4 },

//   },
//   { timestamps: true }
// );

// export default mongoose.models.product ||
//   mongoose.model("product", productSchema);

import mongoose from "mongoose";

const variantSchema = new mongoose.Schema({
  label: {
    type: String,
    required: true, // Small, Medium, Full
  },
  price: {
    type: Number,
    required: true,
  },
  offerPrice: {
    type: Number,
    default: 0,
  },
});

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    description: [{ type: String }],

    category: { type: String, required: true, lowercase: true },

    // ✅ ONLY VARIANTS (no price confusion)
    variants: {
      type: [variantSchema],
      required: true,
    },

    // ✅ Food tags
    isVeg: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },

    // ✅ Stock
    inStock: { type: Boolean, default: true },

    // ✅ Images
    image: [{ type: String, required: true }],

    // ✅ Ratings (optional)
    rating: { type: Number, default: 4 },
  },
  { timestamps: true }
);

const Product =
  mongoose.models.product || mongoose.model("product", productSchema);

export default Product;
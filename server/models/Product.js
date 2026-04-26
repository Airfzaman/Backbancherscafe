
import mongoose from "mongoose";

const variantSchema = new mongoose.Schema({
  label: {
    type: String,
    required: true,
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

    variants: {
      type: [variantSchema],
      required: true,
    },

    // ✅ FIXED (replaces isVeg)
    foodType: {
      type: String,
      enum: ["veg", "non-veg", "drink"],
      required: true,
      lowercase: true,
    },

    isBestSeller: { type: Boolean, default: false },

    inStock: { type: Boolean, default: true },

    image: [{ type: String, required: true }],

    rating: { type: Number, default: 4 },
  },
  { timestamps: true }
);

const Product =
  mongoose.models.product || mongoose.model("product", productSchema);

export default Product;

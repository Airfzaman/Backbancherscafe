import { v2 as cloudinary } from "cloudinary";
import Product from "../models/Product.js";

// ✅ ADD PRODUCT
export const addProduct = async (req, res) => {
  try {
    const productData = JSON.parse(req.body.productData);
    const images = req.files;

    const imagesUrl = await Promise.all(
      images.map(async (item) => {
        const result = await cloudinary.uploader.upload(item.path);
        return result.secure_url;
      })
    );

    const product = await Product.create({
      ...productData,
      image: imagesUrl,
      inStock: true,
    });

    res.json({ success: true, product });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ✅ GET ALL PRODUCTS
export const productList = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ success: true, products });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ✅ GET SINGLE PRODUCT
export const productById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, product });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ✅ DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    await Product.findByIdAndDelete(id);

    res.json({ success: true, message: "Product deleted" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ✅ TOGGLE STOCK
export const toggleProductStock = async (req, res) => {
  try {
    const { id, inStock } = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      { inStock },
      { new: true }
    );

    res.json({ success: true, product });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
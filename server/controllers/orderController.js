import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Razorpay from "razorpay";
import crypto from "crypto";
import User from "../models/User.js";
import axios from "axios";
import Address from "../models/Address.js";
import { getNextOrderNumber } from "../utils/counter.js";

const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});
export const placeOrderCOD = async (req, res) => {
  
try {
  // const userId = req.userId;
  const userId = req.userId || req.body.userId;
  const orderNumber = await getNextOrderNumber();

  const {items, address, shippingFee = 0, amount } = req.body;

  // ✅ Basic validation
  if (!address || !Array.isArray(items) || items.length === 0) {
    return res.json({ success: false, message: "Invalid data" });
  }

  // ✅ Validate items
  for (const item of items) {
    const product = await Product.findById(item.product);

    if (!product) {
      throw new Error("Invalid product ID");
    }

    if (
      !item.variant ||
      typeof item.variant.offerPrice !== "number" ||
      typeof item.quantity !== "number"
    ) {
      throw new Error("Invalid variant or quantity");
    }
  }

  // ✅ Create order
  const order = await Order.create({
    userId,
    orderNumber,
    items: items.map(item => ({
      product: item.product,
      variant: item.variant,
      quantity: item.quantity,
    })),
    amount,
    address,
    shippingFee,
    paymentType: "COD",
  });

  // ✅ Get user
  const user = await User.findById(userId);

  // ✅ Format order items
  const orderItems = items
    .map(item =>
      `${Product.name}-Varient:${item.variant.label} - Qty: ${item.quantity} - ₹${item.variant.offerPrice}`
    )
    .join("\n");

  // ✅ Telegram message
  const message =
    `🛒 *New Order*\n\n` +
    `👤 Customer: ${user?.name || "Customer"}\n` +
    `👤 Phonenumber: ${user.number}\n` +
    `📦 Order ID: ${orderNumber}\n\n` +
    `🛍 Items:\n${orderItems}\n\n` +
    `🚚 Shipping Fee: ₹${shippingFee}\n` +
    `💰 Total: ₹${amount}`;

  // ✅ Send to Telegram
  await axios.post(
    `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: "Markdown",
    }
  );

  // ✅ Response
  return res.json({
    success: true,
    message: "Order Placed✅",
  });

} catch (error) {
  return res.json({ success: false, message: error.message });
}
};


// ================== RAZORPAY ==================
export const placeOrderRazorpay = async (req, res) => {
  try {
    const userId = req.userId; // ✅ FIX
const { items, address, shippingFee = 0, amount } = req.body;
    // const { userId, items, address, shippingFee = 0, amount } = req.body;

    if (!address || !Array.isArray(items) || items.length === 0) {
      return res.json({ success: false, message: "Invalid data" });
    }

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) throw new Error("Invalid product ID");

      if (
        !item.variant ||
        typeof item.variant.offerPrice !== "number" ||
        typeof item.quantity !== "number"
      ) {
        throw new Error("Invalid variant or quantity");
      }
    }

    // ✅ Save order
    const order = await Order.create({
      userId,
      items: items.map(item => ({
        product: item.product,
        variant: item.variant,
        quantity: item.quantity,
      })),
      shippingFee,
      amount,
      address,
      paymentType: "Online",
    });

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: order._id.toString(),
    };

    const razorpayOrder = await razorpayInstance.orders.create(options);

    return res.json({
      success: true,
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      orderDbId: order._id,
      razorpayKey: process.env.RAZORPAY_KEY_ID,
    });

  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// ================== VERIFY ==================
export const verifyRazorpayPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderDbId,
      // userId,
    } = req.body;
    const userId = req.userId;
// await User.findByIdAndUpdate(userId, { cartItems: [] });
    const sign = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(sign)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.json({ success: false, message: "Payment verification failed" });
    }

    await Order.findByIdAndUpdate(orderDbId, { isPaid: true });
    await User.findByIdAndUpdate(userId, { cartItems: [] });

    return res.json({ success: true, message: "Payment verified successfully" });

  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.userId;

    const orders = await Order.find({
      userId,
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate({
        path: "items.product",
        select: "name image category",
      })
      .populate("address")
      .sort({ createdAt: -1 });

    // ✅ THIS WAS MISSING
    res.json({ success: true, orders });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ================== ADMIN ==================
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ================== UPDATE STATUS ==================
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await Order.findById(orderId);

    order.status = status;
    order.statusTimeline.push({
      status,
      timestamp: new Date(),
    });

    await order.save();

    return res.json({ success: true });

  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

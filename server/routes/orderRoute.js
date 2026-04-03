// import express from 'express';
// import authUser from '../middlewares/authUser.js';
// import { getAllOrders, getUserOrders, placeOrderCOD, placeOrderStripe } from '../controllers/orderController.js';
// import authSeller from '../middlewares/authSeller.js';

// const orderRouter = express.Router();

// orderRouter.post('/cod', authUser, placeOrderCOD)
// orderRouter.get('/user', authUser, getUserOrders)
// orderRouter.get('/seller', authSeller, getAllOrders)
// orderRouter.post('/stripe', authUser, placeOrderStripe)

// export default orderRouter;



import express from 'express';
import authUser from '../middlewares/authUser.js';
import authSeller from '../middlewares/authSeller.js';
import {
  getAllOrders,
  getUserOrders,
  placeOrderCOD,
  placeOrderRazorpay,
  verifyRazorpayPayment,
  updateOrderStatus
} from '../controllers/orderController.js';

const orderRouter = express.Router();

// COD Orders
orderRouter.post('/cod', authUser, placeOrderCOD);

// Razorpay Online Orders
orderRouter.post('/razorpay', authUser, placeOrderRazorpay);
orderRouter.post('/verify', authUser, verifyRazorpayPayment);

// Orders by User
orderRouter.get('/user', authUser, getUserOrders);

// All Orders (Admin / Seller)
orderRouter.get('/seller', authSeller, getAllOrders);
// Update order status (Seller)
orderRouter.put('/status/:orderId', authSeller, updateOrderStatus);

export default orderRouter;

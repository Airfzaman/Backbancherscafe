// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema({
//     userId: {type: String, required: true, ref: 'user'},
//     items: [{
//         product: {type: String, required: true, ref: 'product'},
//         quantity: {type: Number, required: true}
//     }],
//     amount: {type: Number, required: true},
//     address: {type: String, required: true, ref: 'address'},
//     status: {type: String, default: 'Order Placed'},
//     paymentType: {type: String, required: true},
//     isPaid: {type: Boolean, required: true, default: false},
// },{ timestamps: true })

// const Order = mongoose.models.order || mongoose.model('order', orderSchema)

// export default Order



// import mongoose from "mongoose";
// const orderSchema = new mongoose.Schema({
//   userId: { type: String, required: true, ref: 'user' },
//   items: [{
//     product: { type: String, required: true, ref: 'product' },
//     quantity: { type: Number, required: true }
//   }],
//   amount: { type: Number, required: true },
//   address: { type: String, required: true, ref: 'address' },
//   status: { type: String, default: 'Order Placed' },
//   statusTimeline: [{
//     status: { type: String, required: true },
//     timestamp: { type: Date, default: Date.now }
//   }],
//   paymentType: { type: String, required: true },
//   isPaid: { type: Boolean, required: true, default: false },
// }, { timestamps: true });
// const Order = mongoose.models.order || mongoose.model('order', orderSchema)

// export default Order

// import mongoose from "mongoose";

// const orderSchema = new mongoose.Schema({
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'user',
//     required: true,
//   },
//   items: [
//     {
//       product: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'product',
//         required: true,
//       },
//       unit: {
//         label:String,
//         sellingPrice: Number,
//         offerPrice: Number,
//       },
//       quantity: {
//         type: Number,
//         required: true,
//       },
//     },
//   ],
//   amount: {
//     type: Number,
//     required: true,
//   },
//   shippingFee: {
//     type: Number,
//     required: true,
//   },
//   // weight: {
//   //   type: String,
//   //   required: true,
//   // },
//   address: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'address',
//     required: true,
//   },
//   paymentType: {
//     type: String,
//     enum: ['COD', 'Online'],
//     required: true,
//   },
//   isPaid: {
//     type: Boolean,
//     default: false,
//   },
//   razorpayOrderId: {
//     type: String,
//   },
//   razorpayPaymentId: {
//     type: String,
//   },
//   status: {
//     type: String,
//     default: 'Order Placed',
//   },
//   statusTimeline: [
//     {
//       status: { type: String, required: true },
//       timestamp: { type: Date, default: Date.now },
//     },
//   ],
// }, { timestamps: true });

// const Order = mongoose.models.order || mongoose.model('order', orderSchema);

// export default Order;


import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true,
  },
  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'product',
        required: true,
      },

      // ✅ FIXED: unit → variant
      variant: {
        label: String,
        price: Number,
        offerPrice: Number,
      },

      quantity: {
        type: Number,
        required: true,
      },
    },
  ],

  amount: {
    type: Number,
    required: true,
  },

  shippingFee: {
    type: Number,
    required: true,
  },

  address: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'address',
    required: true,
  },

  paymentType: {
    type: String,
    enum: ['COD', 'Online'],
    required: true,
  },

  isPaid: {
    type: Boolean,
    default: false,
  },
  orderNumber: {
  type: Number,
  unique: true
},

  razorpayOrderId: String,
  razorpayPaymentId: String,

  status: {
    type: String,
    default: 'Order Placed',
  },

  statusTimeline: [
    {
      status: { type: String, required: true },
      timestamp: { type: Date, default: Date.now },
    },
  ],
}, { timestamps: true });

const Order = mongoose.models.order || mongoose.model('order', orderSchema);

export default Order;

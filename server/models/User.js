// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//     name: {type: String, required: true },
//     email: {type: String, required: true, unique: true},
//     password: {type: String, required: true },
//     cartItems: {type: Object, default: {} },
// }, {minimize: false})

// const User = mongoose.models.user || mongoose.model('user', userSchema)

// export default User



import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    cartItems: { type: Object, default: {} },
    
    // 🔒 For forgot password
    resetToken: { type: String },
    resetTokenExpiry: { type: Date },
  },
  { minimize: false }
);

const User = mongoose.models.user || mongoose.model("user", userSchema);

export default User;


// import mongoose from 'mongoose';

// const userSchema = new mongoose.Schema({
//   phone: {
//     type: String,
//     required: true,
//     unique: true,
//   },
// //   name: {
// //     type: String,
// //     default: '',
// //   },
// //   profilePic: {
// //     type: String,
// //     default: '',
// //   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   }
// });

// export default mongoose.model('User', userSchema);

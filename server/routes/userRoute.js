import express from 'express';
import { isAuth, login, logout, register,forgotPassword,resetPassword } from '../controllers/userController.js';
import authUser from '../middlewares/authUser.js';

const userRouter = express.Router();

userRouter.post('/register', register)
userRouter.post('/login', login)
userRouter.get('/is-auth', authUser, isAuth)
userRouter.get('/logout', authUser, logout)
userRouter.post('/forgot-password',forgotPassword);
userRouter.post('/reset-password/:token', resetPassword); // ✅ Correct
export default userRouter





// import express from 'express';
// import { firebaseLogin, logout, isAuth } from '../controllers/userController.js';
// import authUser from '../middlewares/authUser.js';

// const userRouter = express.Router();

// // 📱 Firebase OTP Login (receives idToken from frontend)
// userRouter.post('/firebase-login', firebaseLogin);

// // 🔒 Check if user is authenticated
// userRouter.get('/is-auth', authUser, isAuth);

// // 🚪 Logout (clears cookie)
// userRouter.get('/logout', authUser, logout);

// export default userRouter;

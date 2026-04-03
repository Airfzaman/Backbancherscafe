// import express from 'express';
// import { upload } from '../configs/multer.js';
// import authSeller from '../middlewares/authSeller.js';
// import { addProduct,productById, productList,updateProductUnits,toggleProductStock,deleteProductUnit } from '../controllers/productController.js';

// const productRouter = express.Router();

// productRouter.post('/add', upload.array(["images"]), authSeller, addProduct);
// productRouter.get('/list', productList)
// productRouter.get('/id', productById)
// // productRouter.post('/stock', authSeller, changeStock)
// // productRouter.post('/update-units', updateProductUnits);
// productRouter.post('/stock', toggleProductStock);
// productRouter.post('/update-units', updateProductUnits);
// productRouter.post('/delete-unit', deleteProductUnit);


// export default productRouter;

import express from 'express';
import { upload } from '../configs/multer.js';
import authSeller from '../middlewares/authSeller.js';

import {
  addProduct,
  productById,
  productList,
  deleteProduct,
  toggleProductStock
} from '../controllers/productController.js';

const productRouter = express.Router();

// ✅ ADD PRODUCT
productRouter.post(
  '/add',
  upload.array("images", 4),
  authSeller,
  addProduct
);

// ✅ GET ALL PRODUCTS
productRouter.get('/list', productList);

// ✅ GET SINGLE PRODUCT (IMPORTANT FIX)
productRouter.get('/:id', productById);

// ✅ DELETE PRODUCT
productRouter.delete('/:id', authSeller, deleteProduct);

// ✅ TOGGLE STOCK
productRouter.post('/stock', authSeller, toggleProductStock);

export default productRouter;
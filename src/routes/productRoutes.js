import express from 'express';
import {
  getProducts,
  getProductById,
  getProductsByCategory,
} from '../controllers/productController.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.get('/category/:category', getProductsByCategory);

export default router;

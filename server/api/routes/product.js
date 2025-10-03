import { Router } from "express";
const router = Router();
import { createProduct, deleteProduct, updateProduct } from "../controllers/product/index.js";

router.post('/', createProduct);
router.post('/:id', updateProduct);
router.delete('/:id', deleteProduct)

export default router;
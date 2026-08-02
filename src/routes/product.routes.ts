import { Router } from "express";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller";

import { authenticate, verifyToken } from "../middleware/auth.middleware";
import { upload } from "../middleware/upload.middleware";

const router = Router();

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);

// Protected routes
router.post(
  "/",
  authenticate,
  upload.single("image"),
  createProduct
);

router.put(
  "/:id",
  authenticate,
  upload.single("image"),
  updateProduct
);

router.delete(
  "/:id",
  authenticate,
  deleteProduct
);

export default router;
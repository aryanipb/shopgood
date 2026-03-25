import { Router } from "express";
import {
  getFeaturedProducts,
  getProductById,
  getProducts
} from "../controllers/productController.js";
import { asyncHandler } from "../utils/http.js";

const router = Router();

router.get("/", asyncHandler(getProducts));
router.get("/featured", asyncHandler(getFeaturedProducts));
router.get("/:productId", asyncHandler(getProductById));

export default router;

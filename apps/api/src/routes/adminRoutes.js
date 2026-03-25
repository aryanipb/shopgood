import { Router } from "express";
import {
  createProductRecord,
  deleteProductRecord,
  getOrders,
  getProducts,
  getSummary,
  getUsers,
  updateOrderStatusRecord,
  updateProductRecord
} from "../controllers/adminController.js";
import { requireAdmin } from "../middleware/adminMiddleware.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../utils/http.js";

const router = Router();

router.use(requireAuth);
router.use(requireAdmin);
router.get("/summary", asyncHandler(getSummary));
router.get("/users", asyncHandler(getUsers));
router.get("/orders", asyncHandler(getOrders));
router.patch("/orders/:orderId", asyncHandler(updateOrderStatusRecord));
router.get("/products", asyncHandler(getProducts));
router.post("/products", asyncHandler(createProductRecord));
router.patch("/products/:productId", asyncHandler(updateProductRecord));
router.delete("/products/:productId", asyncHandler(deleteProductRecord));

export default router;

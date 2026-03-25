import { Router } from "express";
import { checkout, getOrderDetail, getOrders } from "../controllers/orderController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../utils/http.js";

const router = Router();

router.use(requireAuth);
router.get("/", asyncHandler(getOrders));
router.get("/:orderId", asyncHandler(getOrderDetail));
router.post("/checkout", asyncHandler(checkout));

export default router;

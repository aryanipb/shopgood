import { Router } from "express";
import {
  addToCart,
  getCart,
  getWishlist,
  removeFromCart,
  toggleWishlist,
  updateCart
} from "../controllers/cartController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../utils/http.js";

const router = Router();

router.use(requireAuth);
router.get("/", asyncHandler(getCart));
router.post("/", asyncHandler(addToCart));
router.patch("/", asyncHandler(updateCart));
router.delete("/:productId", asyncHandler(removeFromCart));
router.get("/wishlist", asyncHandler(getWishlist));
router.post("/wishlist/toggle", asyncHandler(toggleWishlist));

export default router;

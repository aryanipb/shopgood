import { Router } from "express";
import { getProfile, saveAddress } from "../controllers/userController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { asyncHandler } from "../utils/http.js";

const router = Router();

router.use(requireAuth);
router.get("/me", asyncHandler(getProfile));
router.post("/me/addresses", asyncHandler(saveAddress));

export default router;

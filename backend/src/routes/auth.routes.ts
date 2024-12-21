import { Router } from "express";
import { signup, login, updateProfile } from "../controllers/auth.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.put("/profile", authenticateToken, updateProfile);

export default router;

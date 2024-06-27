import { Router } from "express";
import {
  getAnalytics,
  getUsers,
  updateUserVerification,
  deleteUser,
  getAllAdminProperties,
  getSettings,
  updateSettings,
} from "../controllers/admin.controller";
import { authenticateToken, requireAdmin } from "../middleware/auth.middleware";

const router = Router();

router.use(authenticateToken, requireAdmin);

router.get("/analytics", getAnalytics);
router.get("/users", getUsers);
router.patch("/users/:id/verify", updateUserVerification);
router.delete("/users/:id", deleteUser);
router.get("/properties", getAllAdminProperties);
router.get("/settings", getSettings);
router.put("/settings", updateSettings);

export default router;

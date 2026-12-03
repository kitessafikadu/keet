import { Router } from "express";
import {
  getAllProperties,
  getPropertyById,
  createProperty,
  deleteProperty,
  updateProperty,
} from "../controllers/property.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

router.get("/", getAllProperties);
router.get("/:id", getPropertyById);
router.post("/", authenticateToken, createProperty);
router.put("/:id", authenticateToken, updateProperty);
router.delete("/:id", authenticateToken, deleteProperty);

export default router;

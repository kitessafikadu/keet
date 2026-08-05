import { Router } from "express";
import { getAllProperties, getPropertyById, createProperty, deleteProperty, updateProperty } from "../controllers/property.controller";

const router = Router();

router.get("/", getAllProperties);
router.get("/:id", getPropertyById);
router.post("/", createProperty);
router.put("/:id", updateProperty);
router.delete("/:id", deleteProperty);

export default router;

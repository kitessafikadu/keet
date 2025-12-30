import { Router } from "express";
import { getAllProperties, getPropertyById, createProperty, deleteProperty } from "../controllers/property.controller";

const router = Router();

router.get("/", getAllProperties);
router.get("/:id", getPropertyById);
router.post("/", createProperty);
router.delete("/:id", deleteProperty);

export default router;

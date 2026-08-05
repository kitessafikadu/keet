import { Router } from "express";
import multer from "multer";
import path from "path";
import { uploadImages } from "../controllers/upload.controller";

const router = Router();

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// POST /upload - Upload multiple images
router.post("/", upload.array("images", 10), uploadImages);

export default router;

import { Router } from "express";
import multer from "multer";
import { uploadImages } from "../controllers/upload.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB per file
    files: 10,
  },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only image files (JPEG, PNG, WebP, GIF, AVIF) are allowed"));
    }
  },
});

// POST /upload - Upload multiple images to Cloudinary
router.post("/", authenticateToken, upload.array("images", 10), uploadImages);

export default router;

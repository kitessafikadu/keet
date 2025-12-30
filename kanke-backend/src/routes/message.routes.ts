import { Router } from "express";
import { getMessages, sendMessage, markAsRead } from "../controllers/message.controller";

const router = Router();

router.get("/", getMessages);
router.post("/", sendMessage);
router.patch("/:id/read", markAsRead);

export default router;

import { Router } from "express";
import { getMessages, sendMessage, markAsRead, deleteConversation, getUnreadCount } from "../controllers/message.controller";

const router = Router();

router.get("/", getMessages);
router.get("/unread-count", getUnreadCount);
router.post("/", sendMessage);
router.patch("/:id/read", markAsRead);
router.delete("/conversation/:propertyId/:userId1/:userId2", deleteConversation);

export default router;

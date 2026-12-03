import { Router } from "express";
import {
  getMessages,
  sendMessage,
  markAsRead,
  markConversationAsRead,
  deleteConversation,
  getUnreadCount,
  streamMessages,
} from "../controllers/message.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

// SSE stream authenticates via ?token= query param
router.get("/stream", streamMessages);

router.use(authenticateToken);

router.get("/", getMessages);
router.get("/unread-count", getUnreadCount);
router.post("/", sendMessage);
router.patch("/:id/read", markAsRead);
router.patch("/conversation/:propertyId/:otherUserId/read", markConversationAsRead);
router.delete("/conversation/:propertyId/:userId1/:userId2", deleteConversation);

export default router;

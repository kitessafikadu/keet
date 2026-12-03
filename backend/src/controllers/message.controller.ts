import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../index";
import { JWT_SECRET, UserPayload } from "../middleware/auth.middleware";

// Active SSE connections keyed by userId
const sseClients = new Map<string, Set<Response>>();

const emitToUser = (userId: string, event: string, payload: unknown) => {
  const clients = sseClients.get(userId);
  if (!clients) return;
  const data = `event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const res of clients) {
    res.write(data);
  }
};

export const streamMessages = (req: Request, res: Response) => {
  const token = String(req.query.token || "");
  if (!token) {
    return res.status(401).json({ error: "Authentication required" });
  }

  let userId = "";
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as UserPayload;
    userId = decoded.id || decoded.userId || "";
  } catch {
    return res.status(403).json({ error: "Invalid or expired token" });
  }

  if (!userId) {
    return res.status(401).json({ error: "Invalid user token" });
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  if (!sseClients.has(userId)) {
    sseClients.set(userId, new Set());
  }
  sseClients.get(userId)!.add(res);

  res.write(`event: connected\ndata: ${JSON.stringify({ userId })}\n\n`);

  const keepAlive = setInterval(() => {
    res.write(": keep-alive\n\n");
  }, 25000);

  req.on("close", () => {
    clearInterval(keepAlive);
    const set = sseClients.get(userId);
    if (set) {
      set.delete(res);
      if (set.size === 0) sseClients.delete(userId);
    }
  });
};

export const getMessages = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id || String(req.query.userId || "");

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const messages = await prisma.message.findMany({
      where: {
        OR: [{ sender_id: userId }, { receiver_id: userId }],
      },
      include: {
        sender: {
          select: { id: true, full_name: true, profile_photo_url: true, user_type: true },
        },
        receiver: {
          select: { id: true, full_name: true, profile_photo_url: true, user_type: true },
        },
        property: {
          select: { id: true, title: true },
        },
      },
      orderBy: { created_at: "desc" },
    });

    res.json(messages);
  } catch (error) {
    console.error("Failed to fetch messages:", error);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
};

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const sender_id = req.user?.id || req.body.sender_id;
    const { receiver_id, property_id, content } = req.body;

    if (!sender_id || !receiver_id || !content?.trim()) {
      return res.status(400).json({ error: "sender_id, receiver_id, and content are required" });
    }

    const message = await prisma.message.create({
      data: {
        sender_id,
        receiver_id,
        property_id: property_id && property_id !== "null" ? property_id : null,
        content: String(content).trim(),
      },
      include: {
        sender: {
          select: { id: true, full_name: true, profile_photo_url: true, user_type: true },
        },
        receiver: {
          select: { id: true, full_name: true, profile_photo_url: true, user_type: true },
        },
        property: {
          select: { id: true, title: true },
        },
      },
    });

    // Push real-time event to both receiver and sender
    emitToUser(receiver_id, "new_message", message);
    if (sender_id !== receiver_id) {
      emitToUser(sender_id, "new_message", message);
    }

    res.status(201).json(message);
  } catch (error) {
    console.error("Failed to send message:", error);
    res.status(500).json({ error: "Failed to send message" });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);

    const message = await prisma.message.update({
      where: { id },
      data: { read: true },
    });

    res.json(message);
  } catch (error) {
    res.status(500).json({ error: "Failed to update message" });
  }
};

export const markConversationAsRead = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const propertyId = String(req.params.propertyId);
    const otherUserId = String(req.params.otherUserId);

    if (!userId) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const result = await prisma.message.updateMany({
      where: {
        sender_id: otherUserId,
        receiver_id: userId,
        property_id: propertyId === "null" ? null : propertyId,
        read: false,
      },
      data: { read: true },
    });

    res.json({ updated: result.count });
  } catch (error) {
    console.error("Mark conversation read error:", error);
    res.status(500).json({ error: "Failed to mark conversation as read" });
  }
};

export const deleteConversation = async (req: Request, res: Response) => {
  try {
    const userId1 = String(req.params.userId1);
    const userId2 = String(req.params.userId2);
    const propertyId = String(req.params.propertyId);

    if (req.user?.id && req.user.id !== userId1 && req.user.id !== userId2) {
      return res.status(403).json({ error: "Forbidden" });
    }

    await prisma.message.deleteMany({
      where: {
        AND: [
          {
            OR: [
              { sender_id: userId1, receiver_id: userId2 },
              { sender_id: userId2, receiver_id: userId1 },
            ],
          },
          { property_id: propertyId === "null" ? null : propertyId },
        ],
      },
    });

    res.json({ message: "Conversation deleted successfully" });
  } catch (error) {
    console.error("Delete conversation error:", error);
    res.status(500).json({ error: "Failed to delete conversation" });
  }
};

export const getUnreadCount = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id || String(req.query.userId || "");
    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const count = await prisma.message.count({
      where: {
        receiver_id: userId,
        read: false,
      },
    });

    res.json({ unreadCount: count });
  } catch (error) {
    console.error("Unread count error:", error);
    res.status(500).json({ error: "Failed to fetch unread count" });
  }
};

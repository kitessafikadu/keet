import { Request, Response } from "express";
import { prisma } from "../index";

export const getMessages = async (req: Request, res: Response) => {
  try {
    const { userId } = req.query; // In a real app, this would come from the JWT auth middleware

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const messages = await prisma.message.findMany({
      where: {
        OR: [
          { sender_id: String(userId) },
          { receiver_id: String(userId) }
        ]
      },
      include: {
        sender: {
          select: { id: true, full_name: true, profile_photo_url: true, user_type: true }
        },
        receiver: {
          select: { id: true, full_name: true, profile_photo_url: true, user_type: true }
        },
        property: {
          select: { id: true, title: true }
        }
      },
      orderBy: { created_at: 'desc' }
    });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
};

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { sender_id, receiver_id, property_id, content } = req.body;

    const message = await prisma.message.create({
      data: {
        sender_id,
        receiver_id,
        property_id,
        content
      }
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ error: "Failed to send message" });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);

    const message = await prisma.message.update({
      where: { id },
      data: { read: true }
    });

    res.json(message);
  } catch (error) {
    res.status(500).json({ error: "Failed to update message" });
  }
};

export const deleteConversation = async (req: Request, res: Response) => {
  try {
    const userId1 = String(req.params.userId1);
    const userId2 = String(req.params.userId2);
    const propertyId = String(req.params.propertyId);

    // Delete all messages between these two users for this property
    // We need to match messages where (sender=userId1 AND receiver=userId2) OR (sender=userId2 AND receiver=userId1)
    // AND property_id = propertyId
    
    // Note: If propertyId is 'null' string or missing, handle accordingly, but for now we assume propertyId is important for grouping
    
    await prisma.message.deleteMany({
      where: {
        AND: [
          {
            OR: [
              { sender_id: userId1, receiver_id: userId2 },
              { sender_id: userId2, receiver_id: userId1 }
            ]
          },
          { property_id: propertyId }
        ]
      }
    });

    res.json({ message: "Conversation deleted successfully" });
  } catch (error) {
    console.error("Delete conversation error:", error);
    res.status(500).json({ error: "Failed to delete conversation" });
  }
};

export const getUnreadCount = async (req: Request, res: Response) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const count = await prisma.message.count({
      where: {
        receiver_id: String(userId),
        read: false,
      },
    });

    res.json({ unreadCount: count });
  } catch (error) {
    console.error("Unread count error:", error);
    res.status(500).json({ error: "Failed to fetch unread count" });
  }
};

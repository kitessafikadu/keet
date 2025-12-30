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
    const { id } = req.params;

    const message = await prisma.message.update({
      where: { id },
      data: { read: true }
    });

    res.json(message);
  } catch (error) {
    res.status(500).json({ error: "Failed to update message" });
  }
};

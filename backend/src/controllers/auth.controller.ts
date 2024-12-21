import { Request, Response } from "express";
import { prisma } from "../index";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../middleware/auth.middleware";

export const signup = async (req: Request, res: Response) => {
  try {
    const { email, password, full_name, phone, user_type } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        full_name,
        phone,
        user_type,
        verified: true, // Auto-verify for now as per mock
      },
    });

    const token = jwt.sign(
      { id: user.id, userId: user.id, email: user.email, user_type: user.user_type },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        phone: user.phone,
        user_type: user.user_type,
        verified: user.verified,
        created_at: user.created_at,
      },
      token,
      message: "Signup successful",
    });
  } catch (error) {
    res.status(500).json({ error: "Signup failed" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, userId: user.id, email: user.email, user_type: user.user_type },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      user: {
        id: user.id,
        email: user.email,
        full_name: user.full_name,
        phone: user.phone,
        user_type: user.user_type,
        verified: user.verified,
        created_at: user.created_at,
      },
      token,
      message: "Login successful",
    });
  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const { full_name, phone, bio, profile_photo_url } = req.body;
    const data: Record<string, unknown> = {};
    if (full_name !== undefined) data.full_name = String(full_name).trim();
    if (phone !== undefined) data.phone = String(phone).trim();
    if (bio !== undefined) data.bio = String(bio);
    if (profile_photo_url !== undefined) data.profile_photo_url = String(profile_photo_url);

    const updated = await prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        email: true,
        full_name: true,
        phone: true,
        user_type: true,
        bio: true,
        profile_photo_url: true,
        verified: true,
        created_at: true,
      },
    });

    res.json(updated);
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({ error: "Failed to update profile" });
  }
};

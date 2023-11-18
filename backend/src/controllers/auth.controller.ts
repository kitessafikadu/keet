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

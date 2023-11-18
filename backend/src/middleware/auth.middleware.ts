import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const JWT_SECRET = process.env.JWT_SECRET || "keet-dev-jwt-secret";

export interface UserPayload {
  id: string;
  userId?: string;
  email: string;
  user_type: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as UserPayload;
    req.user = {
      ...decoded,
      id: decoded.id || decoded.userId || "",
    };
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
  const adminEmails = (process.env.ADMIN_EMAILS || "admin@keet.et,admin@ethiopianre.et")
    .split(",")
    .map((e) => e.trim().toLowerCase());

  if (!req.user) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const isAdmin =
    req.user.user_type === "admin" || adminEmails.includes((req.user.email || "").toLowerCase());

  if (!isAdmin) {
    return res.status(403).json({ message: "Admin access required" });
  }

  next();
};

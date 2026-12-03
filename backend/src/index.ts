import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import authRoutes from "./routes/auth.routes";
import propertyRoutes from "./routes/property.routes";
import messageRoutes from "./routes/message.routes";
import uploadRoutes from "./routes/upload.routes";
import savedPropertyRoutes from "./routes/saved-property.routes";
import adminRoutes from "./routes/admin.routes";
import bookingRoutes from "./routes/booking.routes";
import path from "path";

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// Error handler for JSON parsing errors
app.use((err: any, req: any, res: any, next: any) => {
  if (err instanceof SyntaxError && "body" in err) {
    console.error("JSON Parsing Error:", err.message);
    return res
      .status(400)
      .json({ error: "Invalid JSON", message: err.message });
  }
  next(err);
});

// Basic health check
app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", service: "keet-backend", database: "connected" });
  } catch {
    res.status(200).json({ status: "ok", service: "keet-backend", database: "disconnected" });
  }
});

// Routes
app.use("/auth", authRoutes);
app.use("/properties", propertyRoutes);
app.use("/messages", messageRoutes);
app.use("/upload", uploadRoutes);
app.use("/saved-properties", savedPropertyRoutes);
app.use("/admin", adminRoutes);
app.use("/bookings", bookingRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

export { prisma };

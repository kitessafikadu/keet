import { Request, Response } from "express";
import { prisma } from "../index";

export const getAnalytics = async (_req: Request, res: Response) => {
  try {
    const [totalUsers, activeProperties, totalMessages, properties, users] = await Promise.all([
      prisma.user.count(),
      prisma.property.count({ where: { status: "active" } }),
      prisma.message.count(),
      prisma.property.findMany({
        select: {
          price_birr: true,
          property_type: true,
          views: true,
          created_at: true,
        },
      }),
      prisma.user.findMany({
        select: {
          created_at: true,
        },
      }),
    ]);

    const totalViews = properties.reduce((sum, p) => sum + (p.views || 0), 0);
    const totalValue = properties.reduce((sum, p) => sum + (p.price_birr || 0), 0);

    const typeCounts: Record<string, number> = {};
    for (const p of properties) {
      const key = p.property_type || "other";
      typeCounts[key] = (typeCounts[key] || 0) + 1;
    }
    const propertyTypeData = Object.entries(typeCounts).map(([name, value]) => ({
      name: name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      value,
    }));

    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyMap: Record<string, { month: string; properties: number; users: number; revenue: number }> = {};

    for (const p of properties) {
      const d = new Date(p.created_at);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!monthlyMap[key]) {
        monthlyMap[key] = { month: monthNames[d.getMonth()], properties: 0, users: 0, revenue: 0 };
      }
      monthlyMap[key].properties += 1;
      monthlyMap[key].revenue += p.price_birr || 0;
    }

    for (const u of users) {
      const d = new Date(u.created_at);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!monthlyMap[key]) {
        monthlyMap[key] = { month: monthNames[d.getMonth()], properties: 0, users: 0, revenue: 0 };
      }
      monthlyMap[key].users += 1;
    }

    const monthlyData = Object.entries(monthlyMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([, val]) => val);

    res.json({
      stats: {
        totalUsers,
        activeProperties,
        totalViews,
        totalValue,
        totalMessages,
      },
      monthlyData,
      propertyTypeData,
    });
  } catch (error) {
    console.error("Admin analytics error:", error);
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
};

export const getUsers = async (_req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        full_name: true,
        phone: true,
        user_type: true,
        verified: true,
        created_at: true,
        updated_at: true,
      },
      orderBy: { created_at: "desc" },
    });
    res.json(users);
  } catch (error) {
    console.error("Admin get users error:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

export const updateUserVerification = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { verified } = req.body;

    const user = await prisma.user.update({
      where: { id },
      data: { verified: Boolean(verified) },
      select: {
        id: true,
        email: true,
        full_name: true,
        phone: true,
        user_type: true,
        verified: true,
        created_at: true,
      },
    });
    res.json(user);
  } catch (error) {
    console.error("Admin update user error:", error);
    res.status(500).json({ error: "Failed to update user" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    await prisma.$transaction([
      prisma.savedProperty.deleteMany({ where: { user_id: id } }),
      prisma.message.deleteMany({ where: { OR: [{ sender_id: id }, { receiver_id: id }] } }),
      prisma.property.deleteMany({ where: { seller_id: id } }),
      prisma.user.delete({ where: { id } }),
    ]);
    res.status(204).send();
  } catch (error) {
    console.error("Admin delete user error:", error);
    res.status(500).json({ error: "Failed to delete user" });
  }
};

export const getAllAdminProperties = async (_req: Request, res: Response) => {
  try {
    const properties = await prisma.property.findMany({
      include: {
        seller: {
          select: {
            id: true,
            full_name: true,
            email: true,
          },
        },
      },
      orderBy: { created_at: "desc" },
    });
    res.json(properties);
  } catch (error) {
    console.error("Admin get properties error:", error);
    res.status(500).json({ error: "Failed to fetch properties" });
  }
};

export const getSettings = async (_req: Request, res: Response) => {
  try {
    let settings = await prisma.platformSettings.findUnique({ where: { id: "default" } });
    if (!settings) {
      settings = await prisma.platformSettings.create({
        data: { id: "default" },
      });
    }
    res.json(settings);
  } catch (error) {
    console.error("Admin get settings error:", error);
    res.status(500).json({ error: "Failed to fetch settings" });
  }
};

export const updateSettings = async (req: Request, res: Response) => {
  try {
    const {
      commission_rate,
      min_listing_price,
      max_listing_price,
      vr_tours_enabled,
      messaging_enabled,
      user_registration,
      property_listing,
      smtp_host,
      smtp_port,
      sender_email,
      session_timeout_mins,
      max_login_attempts,
      lockout_duration_mins,
    } = req.body;

    const data: Record<string, unknown> = {};
    if (commission_rate !== undefined) data.commission_rate = Number(commission_rate);
    if (min_listing_price !== undefined) data.min_listing_price = Number(min_listing_price);
    if (max_listing_price !== undefined) data.max_listing_price = Number(max_listing_price);
    if (vr_tours_enabled !== undefined) data.vr_tours_enabled = Boolean(vr_tours_enabled);
    if (messaging_enabled !== undefined) data.messaging_enabled = Boolean(messaging_enabled);
    if (user_registration !== undefined) data.user_registration = Boolean(user_registration);
    if (property_listing !== undefined) data.property_listing = Boolean(property_listing);
    if (smtp_host !== undefined) data.smtp_host = smtp_host;
    if (smtp_port !== undefined) data.smtp_port = Number(smtp_port);
    if (sender_email !== undefined) data.sender_email = sender_email;
    if (session_timeout_mins !== undefined) data.session_timeout_mins = Number(session_timeout_mins);
    if (max_login_attempts !== undefined) data.max_login_attempts = Number(max_login_attempts);
    if (lockout_duration_mins !== undefined) data.lockout_duration_mins = Number(lockout_duration_mins);

    const settings = await prisma.platformSettings.upsert({
      where: { id: "default" },
      update: data,
      create: { id: "default", ...data },
    });

    res.json(settings);
  } catch (error) {
    console.error("Admin update settings error:", error);
    res.status(500).json({ error: "Failed to update settings" });
  }
};

import { Request, Response } from "express";
import { prisma } from "../index";

export const createBooking = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const { propertyId, paymentMethod } = req.body;
    if (!propertyId || !paymentMethod) {
      return res.status(400).json({ error: "propertyId and paymentMethod are required" });
    }

    const property = await prisma.property.findUnique({ where: { id: String(propertyId) } });
    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    const amountBirr = property.price_birr;
    const bookingFeeBirr = Math.round(amountBirr * 0.05);
    const totalBirr = amountBirr + bookingFeeBirr;
    const reference = `KEET-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase()}`;

    const booking = await prisma.booking.create({
      data: {
        user_id: userId,
        property_id: property.id,
        payment_method: String(paymentMethod),
        amount_birr: amountBirr,
        booking_fee_birr: bookingFeeBirr,
        total_birr: totalBirr,
        reference,
        status: "pending",
      },
      include: {
        property: {
          select: { id: true, title: true, location: true, price_birr: true },
        },
      },
    });

    res.status(201).json(booking);
  } catch (error) {
    console.error("Create booking error:", error);
    res.status(500).json({ error: "Failed to create booking" });
  }
};

export const getMyBookings = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const bookings = await prisma.booking.findMany({
      where: { user_id: userId },
      include: {
        property: {
          select: { id: true, title: true, location: true, price_birr: true, images: true },
        },
      },
      orderBy: { created_at: "desc" },
    });

    res.json(bookings);
  } catch (error) {
    console.error("Get bookings error:", error);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
};

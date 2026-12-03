import { Request, Response } from "express";
import { prisma } from "../index";

export const getAllProperties = async (req: Request, res: Response) => {
  try {
    const {
      location,
      type,
      listing_type,
      seller_id,
      featured,
      minPrice,
      maxPrice,
      minBedrooms,
      sort,
    } = req.query;

    const priceFilter: Record<string, number> = {};
    if (minPrice && !Number.isNaN(Number(minPrice))) priceFilter.gte = Number(minPrice);
    if (maxPrice && !Number.isNaN(Number(maxPrice))) priceFilter.lte = Number(maxPrice);

    let orderBy: Record<string, "asc" | "desc"> = { created_at: "desc" };
    if (sort === "price_asc") orderBy = { price_birr: "asc" };
    else if (sort === "price_desc") orderBy = { price_birr: "desc" };
    else if (sort === "views") orderBy = { views: "desc" };

    const properties = await prisma.property.findMany({
      where: {
        AND: [
          location ? { location: { contains: String(location), mode: "insensitive" } } : {},
          type ? { property_type: String(type) } : {},
          listing_type ? { listing_type: String(listing_type) } : {},
          featured === "true" ? { featured: true } : {},
          Object.keys(priceFilter).length > 0 ? { price_birr: priceFilter } : {},
          minBedrooms && !Number.isNaN(Number(minBedrooms))
            ? { bedrooms: { gte: Number(minBedrooms) } }
            : {},
          seller_id ? { seller_id: String(seller_id) } : { published: true },
        ],
      },
      include: {
        seller: {
          select: {
            id: true,
            full_name: true,
            profile_photo_url: true,
          },
        },
      },
      orderBy,
    });

    res.json(properties);
  } catch (error) {
    console.error("Get properties error:", error);
    res.status(500).json({ error: "Failed to fetch properties" });
  }
};

export const getPropertyById = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const property = await prisma.property.findUnique({
      where: { id },
      include: {
        seller: {
          select: {
            id: true,
            full_name: true,
            phone: true,
            profile_photo_url: true,
            user_type: true,
          },
        },
      },
    });

    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    await prisma.property.update({
      where: { id },
      data: { views: { increment: 1 } },
    });

    res.json({ ...property, views: property.views + 1 });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch property" });
  }
};

export const createProperty = async (req: Request, res: Response) => {
  try {
    const seller_id = req.user?.id || req.body.seller_id;
    if (!seller_id) {
      return res.status(401).json({ error: "Authentication required" });
    }

    const {
      title,
      description,
      property_type,
      listing_type,
      location,
      price_birr,
      bedrooms,
      bathrooms,
      area_sqm,
      year_built,
      images,
      vr_tour_url,
      vr_model_url,
    } = req.body;

    if (!title || !description || !property_type || !listing_type || !location) {
      return res.status(400).json({ error: "Missing required property fields" });
    }

    const property = await prisma.property.create({
      data: {
        seller_id,
        title: String(title).trim(),
        description: String(description).trim(),
        property_type: String(property_type),
        listing_type: String(listing_type),
        location: String(location).trim(),
        price_birr: parseFloat(price_birr),
        bedrooms: parseInt(bedrooms, 10) || 0,
        bathrooms: parseInt(bathrooms, 10) || 0,
        area_sqm: parseFloat(area_sqm) || 0,
        year_built: parseInt(year_built, 10) || new Date().getFullYear(),
        images: Array.isArray(images) ? images : [],
        vr_tour_url: vr_tour_url ? String(vr_tour_url).trim() : null,
        vr_model_url: vr_model_url ? String(vr_model_url).trim() : null,
        published: true,
      },
    });

    res.status(201).json(property);
  } catch (error) {
    console.error("Create property error:", error);
    res.status(500).json({ error: "Failed to create property" });
  }
};

export const deleteProperty = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const existing = await prisma.property.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Property not found" });
    }

    const isOwner = req.user?.id === existing.seller_id;
    const isAdmin = req.user?.user_type === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: "You are not allowed to delete this property" });
    }

    await prisma.$transaction([
      prisma.savedProperty.deleteMany({ where: { property_id: id } }),
      prisma.message.deleteMany({ where: { property_id: id } }),
      prisma.booking.deleteMany({ where: { property_id: id } }),
      prisma.property.delete({ where: { id } }),
    ]);
    res.status(204).send();
  } catch (error) {
    console.error("Delete property error:", error);
    res.status(500).json({ error: "Failed to delete property" });
  }
};

export const updateProperty = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const existing = await prisma.property.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Property not found" });
    }

    const isOwner = req.user?.id === existing.seller_id;
    const isAdmin = req.user?.user_type === "admin";
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ error: "You are not allowed to update this property" });
    }

    const {
      title,
      description,
      property_type,
      listing_type,
      location,
      price_birr,
      bedrooms,
      bathrooms,
      area_sqm,
      year_built,
      images,
      status,
      published,
      vr_tour_url,
      vr_model_url,
    } = req.body;

    const data: Record<string, unknown> = {};
    if (title !== undefined) data.title = String(title).trim();
    if (description !== undefined) data.description = String(description).trim();
    if (property_type !== undefined) data.property_type = property_type;
    if (listing_type !== undefined) data.listing_type = listing_type;
    if (location !== undefined) data.location = String(location).trim();
    if (price_birr !== undefined) data.price_birr = parseFloat(price_birr);
    if (bedrooms !== undefined) data.bedrooms = parseInt(bedrooms, 10);
    if (bathrooms !== undefined) data.bathrooms = parseInt(bathrooms, 10);
    if (area_sqm !== undefined) data.area_sqm = parseFloat(area_sqm);
    if (year_built !== undefined) data.year_built = parseInt(year_built, 10);
    if (images !== undefined) data.images = images;
    if (status !== undefined) data.status = status;
    if (published !== undefined) data.published = published;
    if (vr_tour_url !== undefined) data.vr_tour_url = vr_tour_url ? String(vr_tour_url).trim() : null;
    if (vr_model_url !== undefined) data.vr_model_url = vr_model_url ? String(vr_model_url).trim() : null;

    const property = await prisma.property.update({
      where: { id },
      data,
    });

    res.json(property);
  } catch (error) {
    console.error("Property update error:", error);
    res.status(500).json({ error: "Failed to update property" });
  }
};

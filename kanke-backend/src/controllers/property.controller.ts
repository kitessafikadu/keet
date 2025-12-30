import { Request, Response } from "express";
import { prisma } from "../index";

export const getAllProperties = async (req: Request, res: Response) => {
  try {
    const { location, type, listing_type, seller_id } = req.query;
    
    const properties = await prisma.property.findMany({
      where: {
        AND: [
          location ? { location: { contains: String(location), mode: 'insensitive' } } : {},
          type ? { property_type: String(type) } : {},
          listing_type ? { listing_type: String(listing_type) } : {},
          seller_id ? { seller_id: String(seller_id) } : {},
          { published: true }
        ]
      },
      include: {
        seller: {
          select: {
            id: true,
            full_name: true,
            profile_photo_url: true
          }
        }
      }
    });

    res.json(properties);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch properties" });
  }
};

export const getPropertyById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const property = await prisma.property.findUnique({
      where: { id },
      include: {
        seller: {
          select: {
            id: true,
            full_name: true,
            phone: true,
            profile_photo_url: true,
            user_type: true
          }
        }
      }
    });

    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    res.json(property);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch property" });
  }
};

export const createProperty = async (req: Request, res: Response) => {
  try {
    const { 
      seller_id, title, description, property_type, listing_type, 
      location, price_birr, bedrooms, bathrooms, area_sqm, 
      year_built, images 
    } = req.body;

    const property = await prisma.property.create({
      data: {
        seller_id,
        title,
        description,
        property_type,
        listing_type,
        location,
        price_birr: parseFloat(price_birr),
        bedrooms: parseInt(bedrooms),
        bathrooms: parseInt(bathrooms),
        area_sqm: parseFloat(area_sqm),
        year_built: parseInt(year_built),
        images,
        published: true // Auto-publish for mock purposes
      }
    });

    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ error: "Failed to create property" });
  }
};
export const deleteProperty = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.property.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to delete property" });
  }
};

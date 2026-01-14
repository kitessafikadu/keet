import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    // other fields if needed
  };
}

export const toggleSavedProperty = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { propertyId } = req.body;

    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    if (!propertyId) {
      return res.status(400).json({ message: 'Property ID is required' });
    }

    // Check if already saved
    const existingSave = await prisma.savedProperty.findUnique({
      where: {
        user_id_property_id: {
          user_id: userId,
          property_id: propertyId
        }
      }
    });

    if (existingSave) {
      // Unsave
      await prisma.savedProperty.delete({
        where: {
          id: existingSave.id
        }
      });
      return res.status(200).json({ saved: false, message: 'Property removed from saved' });
    } else {
      // Save
      await prisma.savedProperty.create({
        data: {
          user_id: userId,
          property_id: propertyId
        }
      });
      return res.status(200).json({ saved: true, message: 'Property saved' });
    }

  } catch (error) {
    console.error('Toggle saved property error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getSavedProperties = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const savedProperties = await prisma.savedProperty.findMany({
      where: {
        user_id: userId
      },
      include: {
        property: true
      },
      orderBy: {
        created_at: 'desc'
      }
    });

    // Extract property data directly
    const properties = savedProperties.map(sp => ({
        ...sp.property,
        saved_at: sp.created_at
    }));

    return res.status(200).json(properties);

  } catch (error) {
    console.error('Get saved properties error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const checkSavedStatus = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { propertyId } = req.params;

    if (!userId) {
        // If not logged in, just say not saved
        return res.status(200).json({ saved: false });
    }

    const saved = await prisma.savedProperty.findUnique({
      where: {
        user_id_property_id: {
          user_id: userId,
          property_id: propertyId
        }
      }
    });

    return res.status(200).json({ saved: !!saved });

  } catch (error) {
    console.error('Check saved status error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

import { Router } from 'express';
// Auth middleware fixed

import { toggleSavedProperty, getSavedProperties, checkSavedStatus } from '../controllers/saved-property.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// All routes here (except maybe check status if we want it public-ish, but logic relies on user token) require auth
// Actually checkSavedStatus handles missing token gracefully in existing logic? No controller checks req.user.id
// So we should apply auth middleware optionally or handle it. 
// For now let's assume valid token is passed for these ops.

router.post('/', authenticateToken, toggleSavedProperty);
router.get('/', authenticateToken, getSavedProperties);
router.get('/:propertyId', authenticateToken, checkSavedStatus);

export default router;

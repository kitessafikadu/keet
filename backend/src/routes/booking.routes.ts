import { Router } from "express";
import { createBooking, getMyBookings } from "../controllers/booking.controller";
import { authenticateToken } from "../middleware/auth.middleware";

const router = Router();

router.use(authenticateToken);

router.post("/", createBooking);
router.get("/my", getMyBookings);

export default router;

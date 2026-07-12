import { Router } from "express"

import {
  createBooking,
  listMyBookings,
} from "../controllers/bookings.controller.js"
import { asyncHandler } from "../middleware/error.middleware.js"
import { requireAuth } from "../middleware/auth.middleware.js"

export const bookingsRouter = Router()

bookingsRouter.use(requireAuth)
bookingsRouter.get("/", asyncHandler(listMyBookings))
bookingsRouter.post("/", asyncHandler(createBooking))

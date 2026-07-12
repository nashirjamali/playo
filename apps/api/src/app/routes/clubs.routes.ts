import { Router } from "express"

import { getClubBySlug, listClubs } from "../controllers/clubs.controller.js"
import { asyncHandler } from "../middleware/error.middleware.js"

export const clubsRouter = Router()

clubsRouter.get("/", asyncHandler(listClubs))
clubsRouter.get("/:slug", asyncHandler(getClubBySlug))

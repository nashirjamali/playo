import { Router } from "express"

import { getCourtBySlug, listCourts } from "../controllers/courts.controller.js"
import { asyncHandler } from "../middleware/error.middleware.js"

export const courtsRouter = Router()

courtsRouter.get("/", asyncHandler(listCourts))
courtsRouter.get("/:slug", asyncHandler(getCourtBySlug))

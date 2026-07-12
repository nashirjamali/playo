import { Router } from "express"

import { getBlogBySlug, listBlogs } from "../controllers/blogs.controller.js"
import { asyncHandler } from "../middleware/error.middleware.js"

export const blogsRouter = Router()

blogsRouter.get("/", asyncHandler(listBlogs))
blogsRouter.get("/:slug", asyncHandler(getBlogBySlug))

import { Router } from "express"

import { me, signIn, signOut, signUp } from "../controllers/auth.controller.js"
import { asyncHandler } from "../middleware/error.middleware.js"
import { requireAuth } from "../middleware/auth.middleware.js"

export const authRouter = Router()

authRouter.post("/signup", asyncHandler(signUp))
authRouter.post("/login", asyncHandler(signIn))
authRouter.post("/logout", asyncHandler(signOut))
authRouter.get("/me", requireAuth, asyncHandler(me))

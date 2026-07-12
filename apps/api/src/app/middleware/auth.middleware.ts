import type { NextFunction, Request, Response } from "express"

import { createAuthClient } from "../../lib/supabase.js"
import { HttpError } from "./error.middleware.js"

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: { id: string; email: string | null }
    }
  }
}

export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  const header = req.headers.authorization
  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined

  if (!token) {
    next(new HttpError(401, "Missing bearer token"))
    return
  }

  const { data, error } = await createAuthClient().auth.getUser(token)

  if (error || !data.user) {
    next(new HttpError(401, "Invalid or expired session"))
    return
  }

  req.user = { id: data.user.id, email: data.user.email ?? null }
  next()
}

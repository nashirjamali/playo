import type { Request, Response } from "express"
import type { AuthSession, SignInInput, SignUpInput } from "@playo/shared-types"

import { createAuthClient } from "../../lib/supabase.js"
import { HttpError } from "../middleware/error.middleware.js"

function toSession(session: {
  access_token: string
  refresh_token: string
  expires_at?: number
  user: { id: string; email?: string | null }
}): AuthSession {
  return {
    accessToken: session.access_token,
    refreshToken: session.refresh_token,
    expiresAt: session.expires_at ?? 0,
    user: { id: session.user.id, email: session.user.email ?? null },
  }
}

export async function signUp(req: Request, res: Response) {
  const { email, password, fullName } = req.body as SignUpInput

  if (!email || !password) {
    throw new HttpError(400, "email and password are required")
  }

  const { data, error } = await createAuthClient().auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName ?? null } },
  })

  if (error) {
    throw new HttpError(400, error.message)
  }

  if (!data.session) {
    res.status(201).json({
      user: { id: data.user?.id, email: data.user?.email ?? null },
      message: "Check your email to confirm your account before logging in.",
    })
    return
  }

  res.status(201).json(toSession(data.session))
}

export async function signIn(req: Request, res: Response) {
  const { email, password } = req.body as SignInInput

  if (!email || !password) {
    throw new HttpError(400, "email and password are required")
  }

  const { data, error } = await createAuthClient().auth.signInWithPassword({
    email,
    password,
  })

  if (error || !data.session) {
    throw new HttpError(401, error?.message ?? "Invalid credentials")
  }

  res.json(toSession(data.session))
}

export async function signOut(req: Request, res: Response) {
  const header = req.headers.authorization
  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined

  if (token) {
    await createAuthClient().auth.admin.signOut(token)
  }

  res.status(204).send()
}

export async function me(req: Request, res: Response) {
  res.json(req.user)
}

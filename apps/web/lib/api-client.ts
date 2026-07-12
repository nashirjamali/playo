import type {
  AuthSession,
  BlogPost,
  Booking,
  Club,
  CreateBookingInput,
  Court,
  SignInInput,
  SignUpInput,
} from "@playo/shared-types"

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"

async function request<T>(
  path: string,
  init?: RequestInit & { token?: string }
): Promise<T> {
  const { token, headers, ...rest } = init ?? {}

  const res = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: {
      ...(rest.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  })

  if (res.status === 204) {
    return undefined as T
  }

  const body = await res.json().catch(() => null)

  if (!res.ok) {
    throw new Error(body?.error ?? `Request failed: ${res.status}`)
  }

  return body as T
}

export const api = {
  clubs: {
    list: () => request<Club[]>("/clubs"),
    bySlug: (slug: string) =>
      request<Club>(`/clubs/${slug}`).catch(() => null),
  },
  courts: {
    list: () => request<Court[]>("/courts"),
    bySlug: (slug: string) =>
      request<Court>(`/courts/${slug}`).catch(() => null),
  },
  blogs: {
    list: () => request<BlogPost[]>("/blogs"),
    bySlug: (slug: string) =>
      request<BlogPost>(`/blogs/${slug}`).catch(() => null),
  },
  auth: {
    signUp: (input: SignUpInput) =>
      request<AuthSession>("/auth/signup", {
        method: "POST",
        body: JSON.stringify(input),
      }),
    signIn: (input: SignInInput) =>
      request<AuthSession>("/auth/login", {
        method: "POST",
        body: JSON.stringify(input),
      }),
    signOut: (token: string) =>
      request<void>("/auth/logout", { method: "POST", token }),
  },
  bookings: {
    list: (token: string) => request<Booking[]>("/bookings", { token }),
    create: (token: string, input: CreateBookingInput) =>
      request<Booking>("/bookings", {
        method: "POST",
        body: JSON.stringify(input),
        token,
      }),
  },
}

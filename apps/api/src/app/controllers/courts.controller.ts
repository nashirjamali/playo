import type { Request, Response } from "express"
import type { Court } from "@playo/shared-types"

import { supabase } from "../../lib/supabase.js"
import { HttpError } from "../middleware/error.middleware.js"

const COURT_SELECT = `*, court_units(*)`

type CourtRow = {
  id: string
  title: string
  slug: string
  category: string
  price_range: string
  schedule: string
  capacity: string
  image: string
  summary: string
  description: string
  surface: string
  hours: string
  best_for: string[]
  amenities: string[]
  booking_notes: string[]
  court_units: {
    id: string
    unit_key: string
    name: string
    surface: string
    price: string
    status: string
    unavailable_slots: string[]
    position: number
  }[]
}

function toCourt(row: CourtRow): Court {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    priceRange: row.price_range,
    schedule: row.schedule,
    capacity: row.capacity,
    image: row.image,
    summary: row.summary,
    description: row.description,
    surface: row.surface,
    hours: row.hours,
    bestFor: row.best_for ?? [],
    amenities: row.amenities ?? [],
    bookingNotes: row.booking_notes ?? [],
    units: [...(row.court_units ?? [])]
      .sort((a, b) => a.position - b.position)
      .map((u) => ({
        id: u.unit_key,
        name: u.name,
        surface: u.surface,
        price: u.price,
        status: u.status,
        unavailableSlots: u.unavailable_slots ?? [],
      })),
  }
}

export async function listCourts(_req: Request, res: Response) {
  const { data, error } = await supabase.from("courts").select(COURT_SELECT)

  if (error) {
    throw new HttpError(500, error.message)
  }

  res.json((data as CourtRow[]).map(toCourt))
}

export async function getCourtBySlug(req: Request, res: Response) {
  const { data, error } = await supabase
    .from("courts")
    .select(COURT_SELECT)
    .eq("slug", req.params.slug)
    .maybeSingle()

  if (error) {
    throw new HttpError(500, error.message)
  }

  if (!data) {
    throw new HttpError(404, `Court not found: ${req.params.slug}`)
  }

  res.json(toCourt(data as CourtRow))
}

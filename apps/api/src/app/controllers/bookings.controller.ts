import type { Request, Response } from "express"
import type { Booking, BookingStatus, CreateBookingInput } from "@playo/shared-types"

import { supabase } from "../../lib/supabase.js"
import { HttpError } from "../middleware/error.middleware.js"

type BookingRow = {
  id: string
  user_id: string
  court_unit_id: string | null
  club_id: string | null
  booking_date: string | null
  time_slot: string | null
  status: BookingStatus
  price: string | null
  created_at: string
}

function toBooking(row: BookingRow): Booking {
  return {
    id: row.id,
    userId: row.user_id,
    courtUnitId: row.court_unit_id,
    clubId: row.club_id,
    bookingDate: row.booking_date,
    timeSlot: row.time_slot,
    status: row.status,
    price: row.price,
    createdAt: row.created_at,
  }
}

export async function listMyBookings(req: Request, res: Response) {
  const { data, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("user_id", req.user!.id)
    .order("created_at", { ascending: false })

  if (error) {
    throw new HttpError(500, error.message)
  }

  res.json((data as BookingRow[]).map(toBooking))
}

async function resolveCourtUnitId(courtSlug: string, unitKey: string) {
  const { data: court, error: courtError } = await supabase
    .from("courts")
    .select("id")
    .eq("slug", courtSlug)
    .maybeSingle()

  if (courtError) {
    throw new HttpError(500, courtError.message)
  }

  if (!court) {
    throw new HttpError(404, `Court not found: ${courtSlug}`)
  }

  const { data: unit, error: unitError } = await supabase
    .from("court_units")
    .select("id")
    .eq("court_id", court.id)
    .eq("unit_key", unitKey)
    .maybeSingle()

  if (unitError) {
    throw new HttpError(500, unitError.message)
  }

  if (!unit) {
    throw new HttpError(404, `Court unit not found: ${unitKey}`)
  }

  return unit.id as string
}

export async function createBooking(req: Request, res: Response) {
  const body = req.body as CreateBookingInput

  if (!(body.courtSlug && body.unitKey) && !body.clubId) {
    throw new HttpError(
      400,
      "Either (courtSlug and unitKey) or clubId is required"
    )
  }

  const courtUnitId =
    body.courtSlug && body.unitKey
      ? await resolveCourtUnitId(body.courtSlug, body.unitKey)
      : null

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      user_id: req.user!.id,
      court_unit_id: courtUnitId,
      club_id: body.clubId ?? null,
      booking_date: body.bookingDate ?? null,
      time_slot: body.timeSlot ?? null,
      price: body.price ?? null,
    })
    .select("*")
    .single()

  if (error) {
    throw new HttpError(500, error.message)
  }

  res.status(201).json(toBooking(data as BookingRow))
}

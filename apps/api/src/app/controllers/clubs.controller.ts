import type { Request, Response } from "express"
import type { Club } from "@playo/shared-types"

import { supabase } from "../../lib/supabase.js"
import { HttpError } from "../middleware/error.middleware.js"

const CLUB_SELECT = `*, club_sessions(*), club_reviews(*)`

type ClubRow = {
  id: string
  name: string
  slug: string
  event_title: string
  sport: string
  schedule: string
  members: string
  joined: number
  capacity: number
  price: string
  event_date: string
  event_time: string
  location: string
  address: string
  organizer: string
  created_by: string
  payment_note: string
  description: string
  summary: string
  image: string
  tags: string[]
  level: string
  home_court: string
  home_court_href: string
  meeting_point: string
  benefits: string[]
  club_sessions: {
    title: string
    day: string
    time: string
    description: string
    position: number
  }[]
  club_reviews: { name: string; role: string; quote: string; position: number }[]
}

function toClub(row: ClubRow): Club {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    eventTitle: row.event_title,
    sport: row.sport,
    schedule: row.schedule,
    members: row.members,
    joined: row.joined,
    capacity: row.capacity,
    price: row.price,
    eventDate: row.event_date,
    eventTime: row.event_time,
    location: row.location,
    address: row.address,
    organizer: row.organizer,
    createdBy: row.created_by,
    paymentNote: row.payment_note,
    description: row.description,
    summary: row.summary,
    image: row.image,
    tags: row.tags ?? [],
    level: row.level,
    homeCourt: row.home_court,
    homeCourtHref: row.home_court_href,
    meetingPoint: row.meeting_point,
    benefits: row.benefits ?? [],
    sessions: [...(row.club_sessions ?? [])]
      .sort((a, b) => a.position - b.position)
      .map((s) => ({
        title: s.title,
        day: s.day,
        time: s.time,
        description: s.description,
      })),
    reviews: [...(row.club_reviews ?? [])]
      .sort((a, b) => a.position - b.position)
      .map((r) => ({ name: r.name, role: r.role, quote: r.quote })),
  }
}

export async function listClubs(_req: Request, res: Response) {
  const { data, error } = await supabase.from("clubs").select(CLUB_SELECT)

  if (error) {
    throw new HttpError(500, error.message)
  }

  res.json((data as ClubRow[]).map(toClub))
}

export async function getClubBySlug(req: Request, res: Response) {
  const { data, error } = await supabase
    .from("clubs")
    .select(CLUB_SELECT)
    .eq("slug", req.params.slug)
    .maybeSingle()

  if (error) {
    throw new HttpError(500, error.message)
  }

  if (!data) {
    throw new HttpError(404, `Club not found: ${req.params.slug}`)
  }

  res.json(toClub(data as ClubRow))
}

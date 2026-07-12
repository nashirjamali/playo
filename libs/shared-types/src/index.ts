export type ClubSession = {
  title: string
  day: string
  time: string
  description: string
}

export type ClubReview = {
  name: string
  role: string
  quote: string
}

export type Club = {
  id: string
  name: string
  slug: string
  eventTitle: string
  sport: string
  schedule: string
  members: string
  joined: number
  capacity: number
  price: string
  eventDate: string
  eventTime: string
  location: string
  address: string
  organizer: string
  createdBy: string
  paymentNote: string
  description: string
  summary: string
  image: string
  tags: string[]
  level: string
  homeCourt: string
  homeCourtHref: string
  meetingPoint: string
  sessions: ClubSession[]
  benefits: string[]
  reviews: ClubReview[]
}

export type CourtUnit = {
  id: string
  name: string
  surface: string
  price: string
  status: string
  unavailableSlots: string[]
}

export type Court = {
  id: string
  title: string
  slug: string
  category: string
  priceRange: string
  schedule: string
  capacity: string
  image: string
  summary: string
  description: string
  surface: string
  hours: string
  bestFor: string[]
  amenities: string[]
  bookingNotes: string[]
  units: CourtUnit[]
}

export type BlogSection = {
  heading: string
  body: string[]
}

export type BlogPost = {
  id: string
  title: string
  slug: string
  category: string
  excerpt: string
  date: string
  readTime: string
  author: string
  image: string
  tags: string[]
  intro: string
  sections: BlogSection[]
}

export type Profile = {
  id: string
  fullName: string | null
  phone: string | null
}

export type BookingStatus = "pending" | "confirmed" | "cancelled"

export type Booking = {
  id: string
  userId: string
  courtUnitId: string | null
  clubId: string | null
  bookingDate: string | null
  timeSlot: string | null
  status: BookingStatus
  price: string | null
  createdAt: string
}

export type CreateBookingInput = {
  courtSlug?: string
  unitKey?: string
  clubId?: string
  bookingDate?: string
  timeSlot?: string
  price?: string
}

export type AuthUser = {
  id: string
  email: string | null
}

export type AuthSession = {
  accessToken: string
  refreshToken: string
  expiresAt: number
  user: AuthUser
}

export type SignUpInput = {
  email: string
  password: string
  fullName?: string
}

export type SignInInput = {
  email: string
  password: string
}

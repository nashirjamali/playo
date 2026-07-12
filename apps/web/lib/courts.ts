export type Court = {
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

export type CourtUnit = {
  id: string
  name: string
  surface: string
  price: string
  status: string
  unavailableSlots: string[]
}

export const courts: Court[] = [
  {
    title: "Tennis Court",
    slug: "tennis-court",
    category: "Tennis",
    priceRange: "$24 - $40/hr",
    schedule: "Outdoor clay court",
    capacity: "2-4 players",
    image: "/courts/tennis-court.webp",
    summary:
      "Outdoor clay court for singles, doubles, private coaching, and weekly club ladders.",
    description:
      "A balanced clay court experience for players who want longer rallies, controlled footwork, and a match setting that works for both casual play and structured training.",
    surface: "Clay outdoor surface",
    hours: "06:00 - 22:00",
    bestFor: ["Singles drills", "Doubles matches", "Private tennis coaching"],
    amenities: [
      "Ball basket",
      "Bench area",
      "Evening lighting",
      "Locker access",
    ],
    bookingNotes: [
      "Reserve hourly slots or recurring weekly play.",
      "Coach-supported sessions can be added at checkout.",
      "Recommended footwear: non-marking tennis shoes.",
    ],
    units: [
      {
        id: "tennis-a",
        name: "Tennis Court A",
        surface: "Clay outdoor",
        price: "$24/hr",
        status: "Best value",
        unavailableSlots: ["09:00", "18:00"],
      },
      {
        id: "tennis-b",
        name: "Tennis Court B",
        surface: "Clay outdoor",
        price: "$32/hr",
        status: "Popular",
        unavailableSlots: ["07:00", "17:00", "20:00"],
      },
      {
        id: "tennis-coach",
        name: "Coach Court",
        surface: "Private training",
        price: "$40/hr",
        status: "Trainer-ready",
        unavailableSlots: ["10:00", "16:00"],
      },
    ],
  },
  {
    title: "Futsal Arena",
    slug: "futsal-arena",
    category: "Futsal",
    priceRange: "$38 - $55/hr",
    schedule: "Indoor turf arena",
    capacity: "10-14 players",
    image: "/courts/futsal-arena.webp",
    summary:
      "Indoor turf arena for 5v5 matches, office leagues, and recurring club nights.",
    description:
      "A reliable indoor arena with fast turf, clear booking windows, and enough flexibility for social games, league fixtures, and team practice sessions.",
    surface: "Indoor synthetic turf",
    hours: "06:00 - 23:00",
    bestFor: ["5v5 matches", "Corporate leagues", "Club scrimmage nights"],
    amenities: ["Goal posts", "Scoreboard", "Team bench", "Changing rooms"],
    bookingNotes: [
      "Prime evening slots are best reserved early.",
      "Recurring club bookings are available for fixed weekly games.",
      "Tournament support can be arranged for larger groups.",
    ],
    units: [
      {
        id: "futsal-a",
        name: "Futsal Arena A",
        surface: "Indoor turf",
        price: "$38/hr",
        status: "Available today",
        unavailableSlots: ["19:00", "20:00"],
      },
      {
        id: "futsal-b",
        name: "Futsal Arena B",
        surface: "Indoor turf",
        price: "$45/hr",
        status: "Club-ready",
        unavailableSlots: ["12:00", "18:00"],
      },
      {
        id: "futsal-league",
        name: "League Pitch",
        surface: "Match setup",
        price: "$55/hr",
        status: "Prime slot",
        unavailableSlots: ["08:00", "21:00"],
      },
    ],
  },
  {
    title: "Basketball Hall",
    slug: "basketball-hall",
    category: "Basketball",
    priceRange: "$32 - $48/hr",
    schedule: "Full indoor court",
    capacity: "10 players",
    image: "/courts/basketball-hall.webp",
    summary:
      "Full indoor basketball court for open runs, team drills, and compact tournaments.",
    description:
      "A polished indoor court built for repeat play, with room for focused team practice, friendly open runs, and organized game nights.",
    surface: "Indoor hardwood court",
    hours: "07:00 - 23:00",
    bestFor: ["Open runs", "Team practice", "Tournament brackets"],
    amenities: ["Full court lines", "Hoops", "Scoreboard", "Spectator seating"],
    bookingNotes: [
      "Half-court and full-court booking requests are supported.",
      "Open run groups can reserve recurring weekend windows.",
      "Event packages include scorekeeping support on request.",
    ],
    units: [
      {
        id: "basket-main",
        name: "Main Hall",
        surface: "Full indoor court",
        price: "$48/hr",
        status: "Full court",
        unavailableSlots: ["18:00", "19:00"],
      },
      {
        id: "basket-training",
        name: "Training Court",
        surface: "Half court",
        price: "$32/hr",
        status: "Practice",
        unavailableSlots: ["09:00", "15:00"],
      },
      {
        id: "basket-event",
        name: "Event Court",
        surface: "Tournament setup",
        price: "$44/hr",
        status: "Event-ready",
        unavailableSlots: ["11:00", "20:00"],
      },
    ],
  },
  {
    title: "Badminton Court",
    slug: "badminton-court",
    category: "Badminton",
    priceRange: "$18 - $30/hr",
    schedule: "Indoor court",
    capacity: "2-4 players",
    image: "/courts/badminton-court.webp",
    summary:
      "Indoor badminton court for doubles, casual rallies, and coach-led skill sessions.",
    description:
      "A compact court setup for fast rallies and comfortable weekly routines, ideal for both casual players and groups building a steady badminton habit.",
    surface: "Indoor sport court",
    hours: "06:00 - 22:00",
    bestFor: ["Doubles play", "Skill drills", "Morning club sessions"],
    amenities: ["Net setup", "Shuttle storage", "Bench area", "Locker access"],
    bookingNotes: [
      "Best booked in 60 or 90 minute windows.",
      "Beginner-friendly club pairings are available.",
      "Private coaching can be paired with court time.",
    ],
    units: [
      {
        id: "badminton-1",
        name: "Badminton Court 1",
        surface: "Indoor court",
        price: "$18/hr",
        status: "Quick play",
        unavailableSlots: ["08:00", "17:00"],
      },
      {
        id: "badminton-2",
        name: "Badminton Court 2",
        surface: "Indoor court",
        price: "$24/hr",
        status: "Doubles",
        unavailableSlots: ["10:00", "19:00"],
      },
      {
        id: "badminton-3",
        name: "Badminton Court 3",
        surface: "Coaching lane",
        price: "$30/hr",
        status: "Trainer-ready",
        unavailableSlots: ["07:00", "16:00"],
      },
    ],
  },
  {
    title: "Volleyball Court",
    slug: "volleyball-court",
    category: "Volleyball",
    priceRange: "$28 - $45/hr",
    schedule: "Multi-use court",
    capacity: "12 players",
    image: "/courts/volleyball-court.webp",
    summary:
      "Multi-use volleyball court for mixed teams, social fixtures, and community events.",
    description:
      "A flexible court for groups who want social play, light competition, and a clean setup for recurring volleyball sessions.",
    surface: "Multi-use sport court",
    hours: "07:00 - 22:00",
    bestFor: ["Mixed teams", "Social leagues", "Community events"],
    amenities: [
      "Adjustable net",
      "Team bench",
      "Warmup zone",
      "Changing rooms",
    ],
    bookingNotes: [
      "Suitable for casual events and structured league play.",
      "Court setup support is included for standard bookings.",
      "Group bookings can add event coordination support.",
    ],
    units: [
      {
        id: "volley-a",
        name: "Volleyball Court A",
        surface: "Multi-use court",
        price: "$28/hr",
        status: "Social play",
        unavailableSlots: ["13:00", "18:00"],
      },
      {
        id: "volley-b",
        name: "Volleyball Court B",
        surface: "Multi-use court",
        price: "$36/hr",
        status: "Mixed teams",
        unavailableSlots: ["11:00", "20:00"],
      },
      {
        id: "volley-event",
        name: "Event Court",
        surface: "League setup",
        price: "$45/hr",
        status: "Event-ready",
        unavailableSlots: ["09:00", "17:00"],
      },
    ],
  },
  {
    title: "Fitness Studio",
    slug: "fitness-studio",
    category: "Training",
    priceRange: "$20 - $36/hr",
    schedule: "Gym & conditioning",
    capacity: "Trainer-ready",
    image: "/courts/fitness-studio.webp",
    summary:
      "Gym and conditioning studio for strength work, mobility, and private trainer sessions.",
    description:
      "A training-ready space close to the courts, designed for warmups, conditioning, recovery work, and private trainer routines that support better play.",
    surface: "Strength and cardio zone",
    hours: "06:00 - 23:00",
    bestFor: ["Strength sessions", "Mobility work", "Private trainer programs"],
    amenities: [
      "Free weights",
      "Cardio equipment",
      "Mobility mats",
      "Trainer area",
    ],
    bookingNotes: [
      "Book standalone gym access or pair it with court time.",
      "Private trainer sessions can be scheduled in advance.",
      "Recovery and mobility routines are available for members.",
    ],
    units: [
      {
        id: "fitness-strength",
        name: "Strength Zone",
        surface: "Free weights",
        price: "$20/hr",
        status: "Open access",
        unavailableSlots: ["07:00", "18:00"],
      },
      {
        id: "fitness-cardio",
        name: "Cardio Zone",
        surface: "Conditioning",
        price: "$24/hr",
        status: "Conditioning",
        unavailableSlots: ["08:00", "19:00"],
      },
      {
        id: "fitness-trainer",
        name: "Trainer Studio",
        surface: "Private trainer",
        price: "$36/hr",
        status: "Private session",
        unavailableSlots: ["10:00", "17:00"],
      },
    ],
  },
]

export function getCourtBySlug(slug: string) {
  return courts.find((court) => court.slug === slug)
}

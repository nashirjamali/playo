export type Club = {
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

export const clubs: Club[] = [
  {
    name: "Riverside Tennis Club",
    slug: "riverside-tennis-club",
    eventTitle: "Tennis Doubles Sunset Rally",
    sport: "Tennis",
    schedule: "Tue & Thu evenings",
    members: "86 players",
    joined: 9,
    capacity: 12,
    price: "$24",
    eventDate: "Tue, 07 Jul 2026",
    eventTime: "18:00 - 20:00",
    location: "Tennis Court A · PlayO",
    address: "24 Arena Street, Sport District",
    organizer: "Riverside Tennis Club",
    createdBy: "Nadia",
    paymentNote: "Payment is confirmed at the venue desk.",
    description: "Weekly ladders, doubles sessions, and friendly match nights.",
    summary:
      "A steady tennis community for players who want weekly court time, level-matched rallies, and social doubles nights.",
    image: "/courts/tennis-court.webp",
    tags: ["Weekly ladder", "Doubles"],
    level: "Beginner to advanced",
    homeCourt: "Tennis Court",
    homeCourtHref: "/courts/tennis-court",
    meetingPoint: "Outdoor court lounge",
    sessions: [
      {
        title: "Doubles ladder",
        day: "Tuesday",
        time: "18:00 - 20:00",
        description:
          "Rotating doubles matches with level matching and weekly standings.",
      },
      {
        title: "Stroke clinic",
        day: "Thursday",
        time: "19:00 - 20:30",
        description:
          "Coach-supported drills for footwork, serve rhythm, and rally control.",
      },
      {
        title: "Weekend social rally",
        day: "Saturday",
        time: "08:00 - 10:00",
        description:
          "Casual rallies and partner matching for members who want extra play.",
      },
    ],
    benefits: [
      "Recurring court windows",
      "Partner matching",
      "Coach-supported drills",
      "Member ladder tracking",
    ],
    reviews: [
      {
        name: "Nadia Prameswari",
        role: "Tennis Member",
        quote:
          "The ladder keeps me playing every week without needing to organize partners myself.",
      },
      {
        name: "Jason Kim",
        role: "Doubles Player",
        quote:
          "Good court rhythm, friendly players, and enough structure to keep matches balanced.",
      },
    ],
  },
  {
    name: "Metro Futsal Collective",
    slug: "metro-futsal-collective",
    eventTitle: "Futsal Friday 5v5",
    sport: "Futsal",
    schedule: "Friday nights",
    members: "12 squads",
    joined: 10,
    capacity: 14,
    price: "$38",
    eventDate: "Fri, 03 Jul 2026",
    eventTime: "18:00 - 20:00",
    location: "Futsal Arena A · PlayO",
    address: "24 Arena Street, Sport District",
    organizer: "Metro Futsal Collective",
    createdBy: "Arman",
    paymentNote: "This session accepts venue payment and member credits.",
    description: "Rotating 5v5 games with recurring court slots and standings.",
    summary:
      "A Friday-night futsal collective built around 5v5 rotations, simple fixtures, and club-ready indoor turf.",
    image: "/courts/futsal-arena.webp",
    tags: ["5v5", "League"],
    level: "Social to competitive",
    homeCourt: "Futsal Arena",
    homeCourtHref: "/courts/futsal-arena",
    meetingPoint: "Indoor arena lobby",
    sessions: [
      {
        title: "Open rotation",
        day: "Friday",
        time: "18:00 - 20:00",
        description:
          "Drop-in 5v5 games with mixed squads and quick match rotations.",
      },
      {
        title: "League fixture",
        day: "Friday",
        time: "20:00 - 22:00",
        description:
          "Scheduled team matches with standings, fixtures, and court support.",
      },
      {
        title: "Team practice",
        day: "Sunday",
        time: "16:00 - 18:00",
        description:
          "Reserved practice block for squads preparing for weekly fixtures.",
      },
    ],
    benefits: [
      "Fixed Friday slots",
      "Squad rotations",
      "League standings",
      "Tournament support",
    ],
    reviews: [
      {
        name: "Arman Putra",
        role: "Club Captain",
        quote:
          "Fixtures are easier to manage because the arena slots and teams are already organized.",
      },
      {
        name: "Rio Aditya",
        role: "Futsal Player",
        quote:
          "The Friday rotation helped our squad find stronger opponents without messy scheduling.",
      },
    ],
  },
  {
    name: "Hoop Society Club",
    slug: "hoop-society-club",
    eventTitle: "Hoop Weekend Open Run",
    sport: "Basketball",
    schedule: "Weekend open run",
    members: "64 players",
    joined: 8,
    capacity: 10,
    price: "$32",
    eventDate: "Sat, 04 Jul 2026",
    eventTime: "17:00 - 19:00",
    location: "Main Hall · PlayO",
    address: "24 Arena Street, Sport District",
    organizer: "Hoop Society Club",
    createdBy: "Maya",
    paymentNote: "Payment is collected before the open run starts.",
    description: "Open runs, team scrimmages, and compact tournament formats.",
    summary:
      "A basketball community for weekend open runs, team scrimmages, and compact brackets inside the indoor hall.",
    image: "/courts/basketball-hall.webp",
    tags: ["Open run", "Tournament"],
    level: "Intermediate",
    homeCourt: "Basketball Hall",
    homeCourtHref: "/courts/basketball-hall",
    meetingPoint: "Court-side bench area",
    sessions: [
      {
        title: "Weekend open run",
        day: "Saturday",
        time: "17:00 - 19:00",
        description:
          "Open team rotations for members who want steady weekend games.",
      },
      {
        title: "Shooting block",
        day: "Sunday",
        time: "10:00 - 11:30",
        description:
          "Focused shooting, spacing, and finishing drills before open play.",
      },
      {
        title: "Mini bracket night",
        day: "Monthly",
        time: "18:00 - 21:00",
        description:
          "Compact tournament format for teams that want light competition.",
      },
    ],
    benefits: [
      "Open run matching",
      "Compact tournament nights",
      "Indoor court access",
      "Scorekeeping support",
    ],
    reviews: [
      {
        name: "Maya Santoso",
        role: "Open Run Member",
        quote:
          "The games feel organized but still relaxed. It is easy to jump in and find a team.",
      },
      {
        name: "Kevin Hartono",
        role: "Weekend Player",
        quote:
          "Clean indoor court, good spacing, and enough players for consistent runs.",
      },
    ],
  },
  {
    name: "Morning Badminton Crew",
    slug: "morning-badminton-crew",
    eventTitle: "Badminton Morning Pair",
    sport: "Badminton",
    schedule: "Mon, Wed, Sat",
    members: "48 members",
    joined: 7,
    capacity: 12,
    price: "$18",
    eventDate: "Wed, 08 Jul 2026",
    eventTime: "07:00 - 08:30",
    location: "Badminton Court 2 · PlayO",
    address: "24 Arena Street, Sport District",
    organizer: "Morning Badminton Crew",
    createdBy: "Linda",
    paymentNote: "Cashless or venue desk payment accepted.",
    description: "Doubles play, skill pairing, and early court reservations.",
    summary:
      "A morning badminton crew for doubles players who want early sessions, skill pairing, and regular court windows.",
    image: "/courts/badminton-court.webp",
    tags: ["Doubles", "Morning"],
    level: "Beginner friendly",
    homeCourt: "Badminton Court",
    homeCourtHref: "/courts/badminton-court",
    meetingPoint: "Indoor court entrance",
    sessions: [
      {
        title: "Morning doubles",
        day: "Monday",
        time: "07:00 - 09:00",
        description:
          "Friendly doubles rotations for early players before work hours.",
      },
      {
        title: "Skill pairing",
        day: "Wednesday",
        time: "07:00 - 08:30",
        description:
          "Level-based pairing for rallies, placement, and simple match play.",
      },
      {
        title: "Saturday crew play",
        day: "Saturday",
        time: "08:00 - 10:00",
        description:
          "More relaxed weekly session with extra court time for members.",
      },
    ],
    benefits: [
      "Early court blocks",
      "Doubles pairing",
      "Beginner-friendly rhythm",
      "Coach add-on available",
    ],
    reviews: [
      {
        name: "Linda Garcia",
        role: "Badminton Member",
        quote:
          "The morning schedule is easy to keep, and the group makes doubles pairing simple.",
      },
      {
        name: "Bima Renaldi",
        role: "Weekly Player",
        quote:
          "Friendly members, clear court slots, and enough structure for steady improvement.",
      },
    ],
  },
  {
    name: "Volley Social Club",
    slug: "volley-social-club",
    eventTitle: "Volley Sunday Mix",
    sport: "Volleyball",
    schedule: "Sunday afternoon",
    members: "42 members",
    joined: 11,
    capacity: 18,
    price: "$28",
    eventDate: "Sun, 05 Jul 2026",
    eventTime: "15:00 - 17:00",
    location: "Volleyball Court A · PlayO",
    address: "24 Arena Street, Sport District",
    organizer: "Volley Social Club",
    createdBy: "Salsa",
    paymentNote: "Payment is confirmed after host approval.",
    description:
      "Mixed teams, social fixtures, and beginner-friendly rotations.",
    summary:
      "A social volleyball club for mixed teams, light fixtures, and easy Sunday afternoon community play.",
    image: "/courts/volleyball-court.webp",
    tags: ["Mixed teams", "Social"],
    level: "Casual to intermediate",
    homeCourt: "Volleyball Court",
    homeCourtHref: "/courts/volleyball-court",
    meetingPoint: "Multi-use court area",
    sessions: [
      {
        title: "Sunday social fixture",
        day: "Sunday",
        time: "15:00 - 17:00",
        description:
          "Mixed team rotations with simple scoring and social match flow.",
      },
      {
        title: "Serve and receive",
        day: "Sunday",
        time: "14:00 - 15:00",
        description:
          "Pre-game skill block for serving rhythm and receive positioning.",
      },
      {
        title: "Community match day",
        day: "Monthly",
        time: "16:00 - 19:00",
        description:
          "Open community fixture for members bringing friends or new teams.",
      },
    ],
    benefits: [
      "Mixed team rotations",
      "Social fixtures",
      "Court setup support",
      "Event-ready format",
    ],
    reviews: [
      {
        name: "Salsa Maharani",
        role: "Social Player",
        quote:
          "The vibe is welcoming, and the rotations make it easy to join without already having a full team.",
      },
      {
        name: "Andre Wijaya",
        role: "Team Member",
        quote:
          "Good Sunday routine, clean setup, and players are easy to coordinate with.",
      },
    ],
  },
  {
    name: "Strength & Court Club",
    slug: "strength-court-club",
    eventTitle: "Strength Court Prep",
    sport: "Training",
    schedule: "Flexible sessions",
    members: "Trainer-led",
    joined: 6,
    capacity: 14,
    price: "$20",
    eventDate: "Thu, 09 Jul 2026",
    eventTime: "18:00 - 18:45",
    location: "Strength Zone · Fitness Studio",
    address: "24 Arena Street, Sport District",
    organizer: "Strength & Court Club",
    createdBy: "Dewi",
    paymentNote: "Trainer-led sessions require host confirmation.",
    description: "Court practice paired with strength, mobility, and recovery.",
    summary:
      "A trainer-led club for members who want to connect court practice with strength, mobility, and recovery routines.",
    image: "/courts/fitness-studio.webp",
    tags: ["Gym", "Trainer"],
    level: "All levels",
    homeCourt: "Fitness Studio",
    homeCourtHref: "/courts/fitness-studio",
    meetingPoint: "Strength zone",
    sessions: [
      {
        title: "Strength foundation",
        day: "Tuesday",
        time: "18:00 - 19:00",
        description:
          "Trainer-led strength work for lower body, core, and court movement.",
      },
      {
        title: "Mobility reset",
        day: "Thursday",
        time: "18:00 - 18:45",
        description:
          "Recovery-friendly mobility routines after match-heavy weeks.",
      },
      {
        title: "Court conditioning",
        day: "Saturday",
        time: "09:00 - 10:00",
        description:
          "Agility, acceleration, and conditioning patterns for court sports.",
      },
    ],
    benefits: [
      "Trainer-led sessions",
      "Gym access",
      "Mobility support",
      "Court-specific plans",
    ],
    reviews: [
      {
        name: "Dewi Anggraini",
        role: "Gym Member",
        quote:
          "The trainer sessions connect well with my badminton routine and help me recover better.",
      },
      {
        name: "Raka Putra",
        role: "Court Athlete",
        quote:
          "Simple programming, useful mobility work, and easy to pair with court bookings.",
      },
    ],
  },
]

export function getClubBySlug(slug: string) {
  return clubs.find((club) => club.slug === slug)
}

import { supabase } from "../src/lib/supabase.js"

type SeedClub = {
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
  benefits: string[]
  sessions: { title: string; day: string; time: string; description: string }[]
  reviews: { name: string; role: string; quote: string }[]
}

type SeedCourt = {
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
  units: {
    id: string
    name: string
    surface: string
    price: string
    status: string
    unavailableSlots: string[]
  }[]
}

type SeedBlog = {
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
  sections: { heading: string; body: string[] }[]
}

const clubs: SeedClub[] = [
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

const courts: SeedCourt[] = [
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

const blogs: SeedBlog[] = [
  {
    title: "How to Build a Weekly Court Routine That Actually Sticks",
    slug: "weekly-court-routine",
    category: "Court Booking",
    excerpt:
      "A simple way to plan recurring court time, rotate partners, and keep every week easy to repeat.",
    date: "June 18, 2026",
    readTime: "5 min read",
    author: "PlayO Team",
    image: "/courts/tennis-court.webp",
    tags: ["Booking", "Routine", "Tennis"],
    intro:
      "A strong court routine is less about motivation and more about removing friction. When players know where, when, and who they are playing with, the habit becomes much easier to protect.",
    sections: [
      {
        heading: "Reserve the same rhythm first",
        body: [
          "Start with one reliable weekly slot before adding more sessions. A recurring time window makes planning easier for players, coaches, and venue teams.",
          "If your group is mixed-level, keep the first session social and use the second session for training or match play.",
        ],
      },
      {
        heading: "Pair booking with player matching",
        body: [
          "Court access works better when the group is already clear. Use Open Play sessions for players who do not have a fixed partner yet.",
          "Keep the player count visible, then confirm the final roster before the session starts.",
        ],
      },
      {
        heading: "Make repeat play feel effortless",
        body: [
          "Use the same court, arrival point, and payment flow where possible. Small repeatable details make the whole experience feel organized.",
          "After every session, invite players to the next one while the routine is still fresh.",
        ],
      },
    ],
  },
  {
    title: "Open Play Makes Sport Communities Easier to Start",
    slug: "open-play-community",
    category: "Open Play",
    excerpt:
      "Why shared sessions help new players join faster, meet the right crew, and keep games moving.",
    date: "June 12, 2026",
    readTime: "4 min read",
    author: "Nadia Prameswari",
    image: "/courts/futsal-arena.webp",
    tags: ["Community", "Open Play", "Futsal"],
    intro:
      "Many players want to play more often, but they do not always have a full team ready. Open Play gives them a lighter path into a real session.",
    sections: [
      {
        heading: "Lower the commitment",
        body: [
          "A single shared session is easier to join than a league or long membership. Players can test the venue, group, and level without overcommitting.",
          "This is especially useful for new residents, office groups, and casual players returning to sport.",
        ],
      },
      {
        heading: "Make level and format obvious",
        body: [
          "Good Open Play pages show sport, level, capacity, venue, host, and price clearly. Players should understand the game before they tap join.",
          "When expectations are clear, the session feels smoother for both the host and the players.",
        ],
      },
      {
        heading: "Turn one game into a group",
        body: [
          "After a few repeated sessions, players start recognizing each other. That is the beginning of a community, not just a booking.",
          "Use regular days, named hosts, and clear meeting points to keep that momentum alive.",
        ],
      },
    ],
  },
  {
    title: "What Members Expect From a Modern Sport Center",
    slug: "modern-sport-center-membership",
    category: "Membership",
    excerpt:
      "Court access is only one part of the offer. Members also look for training, recovery, and a reliable community.",
    date: "June 04, 2026",
    readTime: "6 min read",
    author: "PlayO Team",
    image: "/courts/fitness-studio.webp",
    tags: ["Membership", "Gym", "Trainer"],
    intro:
      "A modern membership should feel like a complete sport routine. The best plans connect booking, training, coaching, and community into one simple system.",
    sections: [
      {
        heading: "Give members clear access",
        body: [
          "Members should understand when they can book, how far ahead they can reserve, and which courts are included.",
          "If a plan includes priority windows or recurring slots, make that benefit visible in the comparison table.",
        ],
      },
      {
        heading: "Connect court time with training",
        body: [
          "Players often need warmups, strength work, mobility support, and private coaching around their court sessions.",
          "Gym and trainer access gives the membership more value beyond the hour spent playing.",
        ],
      },
      {
        heading: "Keep progress easy to see",
        body: [
          "Small progress reports, member events, and coach notes help people feel that their routine is moving forward.",
          "The goal is not only access. It is a weekly rhythm that feels worth keeping.",
        ],
      },
    ],
  },
  {
    title: "A Better Booking Flow for Busy Courts",
    slug: "better-booking-flow",
    category: "Operations",
    excerpt:
      "The best booking flows show availability, price, add-ons, and next steps without making players guess.",
    date: "May 28, 2026",
    readTime: "4 min read",
    author: "Arman Lee",
    image: "/courts/badminton-court.webp",
    tags: ["Operations", "Booking", "UX"],
    intro:
      "A booking page has one job: help players choose the right slot with confidence. The clearer the flow, the fewer questions the front desk needs to answer.",
    sections: [
      {
        heading: "Start with the decision",
        body: [
          "Players usually decide based on sport, court type, date, time, and price. Put those controls close together.",
          "Avoid hiding availability behind too many steps. Let users understand the schedule early.",
        ],
      },
      {
        heading: "Show useful add-ons",
        body: [
          "Coaching, equipment, locker access, and recurring slot requests should feel optional, not distracting.",
          "A short add-on list is easier to scan than a long form with unclear benefits.",
        ],
      },
      {
        heading: "Confirm before payment",
        body: [
          "For venues with active court operations, final confirmation can happen after staff checks the schedule.",
          "Make that expectation clear so users understand what happens after checkout.",
        ],
      },
    ],
  },
  {
    title: "Designing Events and Leagues Players Want to Join",
    slug: "events-leagues-players-join",
    category: "Events",
    excerpt:
      "A good event page balances excitement with clear format, level, schedule, and player expectations.",
    date: "May 19, 2026",
    readTime: "5 min read",
    author: "Maya Santoso",
    image: "/courts/basketball-hall.webp",
    tags: ["Events", "Leagues", "Community"],
    intro:
      "Events and leagues work best when players can quickly tell if the format is right for them. The page should make the invitation feel clear, energetic, and low-friction.",
    sections: [
      {
        heading: "Name the format clearly",
        body: [
          "Players need to know whether the event is casual, competitive, mixed-level, team-based, or individual sign-up.",
          "A clear format helps the right players join and reduces mismatched expectations.",
        ],
      },
      {
        heading: "Make scheduling visible",
        body: [
          "Show day, time, venue, capacity, and price near the top of the page. These details decide whether someone can join.",
          "For recurring leagues, include the season rhythm and what happens after registration.",
        ],
      },
      {
        heading: "Keep the next step obvious",
        body: [
          "The call-to-action should match the commitment level. Use join, ask availability, register team, or request invite based on the event.",
          "A focused next step keeps the page from feeling like a poster instead of a working product surface.",
        ],
      },
    ],
  },
  {
    title: "Why Court Photos Matter More Than Stock Fitness Shots",
    slug: "court-photos-matter",
    category: "Design",
    excerpt:
      "Real facility imagery helps players understand surface, lighting, space, and the kind of session they are booking.",
    date: "May 08, 2026",
    readTime: "3 min read",
    author: "PlayO Studio",
    image: "/courts/volleyball-court.webp",
    tags: ["Design", "Assets", "Trust"],
    intro:
      "For a sport center website, images are not decoration. They answer practical questions about the facility and shape the confidence users feel before booking.",
    sections: [
      {
        heading: "Show the actual playing condition",
        body: [
          "Users want to inspect surface, lighting, spacing, and court setup. A real facility image communicates more than a generic action shot.",
          "Use images that show enough of the environment to help players imagine arriving there.",
        ],
      },
      {
        heading: "Match image shape to the layout",
        body: [
          "Portrait cards need portrait-friendly crops. Wide hero sections need images with enough room for text and overlay.",
          "If the image crop fights the layout, the page starts feeling less trustworthy.",
        ],
      },
      {
        heading: "Keep assets optimized",
        body: [
          "Use WebP for facility photos and keep file names readable. It helps page load speed and makes the site easier to maintain.",
          "Fast-loading, well-cropped photos are part of what makes a booking page feel trustworthy.",
        ],
      },
    ],
  },
]

async function seedClubs() {
  for (const club of clubs) {
    const { data: clubRow, error: clubError } = await supabase
      .from("clubs")
      .upsert(
        {
          name: club.name,
          slug: club.slug,
          event_title: club.eventTitle,
          sport: club.sport,
          schedule: club.schedule,
          members: club.members,
          joined: club.joined,
          capacity: club.capacity,
          price: club.price,
          event_date: club.eventDate,
          event_time: club.eventTime,
          location: club.location,
          address: club.address,
          organizer: club.organizer,
          created_by: club.createdBy,
          payment_note: club.paymentNote,
          description: club.description,
          summary: club.summary,
          image: club.image,
          tags: club.tags,
          level: club.level,
          home_court: club.homeCourt,
          home_court_href: club.homeCourtHref,
          meeting_point: club.meetingPoint,
          benefits: club.benefits,
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single()

    if (clubError || !clubRow) {
      throw clubError ?? new Error(`Failed to upsert club ${club.slug}`)
    }

    await supabase.from("club_sessions").delete().eq("club_id", clubRow.id)
    await supabase.from("club_sessions").insert(
      club.sessions.map((session, position) => ({
        club_id: clubRow.id,
        title: session.title,
        day: session.day,
        time: session.time,
        description: session.description,
        position,
      }))
    )

    await supabase.from("club_reviews").delete().eq("club_id", clubRow.id)
    await supabase.from("club_reviews").insert(
      club.reviews.map((review, position) => ({
        club_id: clubRow.id,
        name: review.name,
        role: review.role,
        quote: review.quote,
        position,
      }))
    )

    console.log(`Seeded club: ${club.slug}`)
  }
}

async function seedCourts() {
  for (const court of courts) {
    const { data: courtRow, error: courtError } = await supabase
      .from("courts")
      .upsert(
        {
          title: court.title,
          slug: court.slug,
          category: court.category,
          price_range: court.priceRange,
          schedule: court.schedule,
          capacity: court.capacity,
          image: court.image,
          summary: court.summary,
          description: court.description,
          surface: court.surface,
          hours: court.hours,
          best_for: court.bestFor,
          amenities: court.amenities,
          booking_notes: court.bookingNotes,
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single()

    if (courtError || !courtRow) {
      throw courtError ?? new Error(`Failed to upsert court ${court.slug}`)
    }

    await supabase.from("court_units").delete().eq("court_id", courtRow.id)
    await supabase.from("court_units").insert(
      court.units.map((unit, position) => ({
        court_id: courtRow.id,
        unit_key: unit.id,
        name: unit.name,
        surface: unit.surface,
        price: unit.price,
        status: unit.status,
        unavailable_slots: unit.unavailableSlots,
        position,
      }))
    )

    console.log(`Seeded court: ${court.slug}`)
  }
}

async function seedBlogs() {
  for (const blog of blogs) {
    const { data: blogRow, error: blogError } = await supabase
      .from("blogs")
      .upsert(
        {
          title: blog.title,
          slug: blog.slug,
          category: blog.category,
          excerpt: blog.excerpt,
          date: blog.date,
          read_time: blog.readTime,
          author: blog.author,
          image: blog.image,
          tags: blog.tags,
          intro: blog.intro,
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single()

    if (blogError || !blogRow) {
      throw blogError ?? new Error(`Failed to upsert blog ${blog.slug}`)
    }

    await supabase.from("blog_sections").delete().eq("blog_id", blogRow.id)
    await supabase.from("blog_sections").insert(
      blog.sections.map((section, position) => ({
        blog_id: blogRow.id,
        heading: section.heading,
        body: section.body,
        position,
      }))
    )

    console.log(`Seeded blog: ${blog.slug}`)
  }
}

async function main() {
  await seedClubs()
  await seedCourts()
  await seedBlogs()
  console.log("Seed complete.")
}

main().catch((err) => {
  console.error("Seed failed:", err)
  process.exit(1)
})

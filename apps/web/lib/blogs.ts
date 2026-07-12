export type BlogSection = {
  heading: string
  body: string[]
}

export type BlogPost = {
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

export const blogPosts: BlogPost[] = [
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

export function getBlogBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}

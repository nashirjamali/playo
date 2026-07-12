import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarDays, Trophy, Users } from "lucide-react"

import {
  MainBarengBoard,
  type MainBarengSession,
} from "@/components/main-bareng-board"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Open Play - PlayO",
  description:
    "Find Open Play sessions, join community groups, meet players, and book shared games at PlayO.",
}

const navItems = [
  { label: "Home", href: "/" },
  { label: "Courts", href: "/courts" },
  { label: "Open Play", href: "/clubs" },
  { label: "About Us", href: "/about" },
  { label: "Membership", href: "/price" },
  { label: "Blog", href: "/blog" },
]

const menuItems = [
  ...navItems,
  { label: "Sessions", href: "#sessions" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact", href: "/#contact" },
]

const mainBarengSessions: MainBarengSession[] = [
  {
    title: "Futsal Friday 5v5",
    href: "/clubs/metro-futsal-collective",
    sport: "Futsal",
    level: "Social competitive",
    day: "Friday",
    time: "18:00 - 20:00",
    venue: "Futsal Arena",
    host: "Metro Futsal Collective",
    price: "$38",
    slotsLeft: 4,
    image: "/courts/futsal-arena.webp",
    tags: ["5v5", "League"],
  },
  {
    title: "Tennis Doubles Sunset",
    href: "/clubs/riverside-tennis-club",
    sport: "Tennis",
    level: "All levels",
    day: "Tuesday",
    time: "18:00 - 20:00",
    venue: "Tennis Court",
    host: "Riverside Tennis Club",
    price: "$24",
    slotsLeft: 3,
    image: "/courts/tennis-court.webp",
    tags: ["Doubles", "Weekly ladder"],
  },
  {
    title: "Hoop Weekend Open Run",
    href: "/clubs/hoop-society-club",
    sport: "Basketball",
    level: "Intermediate",
    day: "Saturday",
    time: "17:00 - 19:00",
    venue: "Basketball Hall",
    host: "Hoop Society Club",
    price: "$32",
    slotsLeft: 6,
    image: "/courts/basketball-hall.webp",
    tags: ["Open run", "Tournament"],
  },
  {
    title: "Badminton Morning Pair",
    href: "/clubs/morning-badminton-crew",
    sport: "Badminton",
    level: "Beginner friendly",
    day: "Wednesday",
    time: "07:00 - 08:30",
    venue: "Badminton Court",
    host: "Morning Badminton Crew",
    price: "$18",
    slotsLeft: 5,
    image: "/courts/badminton-court.webp",
    tags: ["Doubles", "Morning"],
  },
  {
    title: "Volley Sunday Mix",
    href: "/clubs/volley-social-club",
    sport: "Volleyball",
    level: "Casual",
    day: "Sunday",
    time: "15:00 - 17:00",
    venue: "Volleyball Court",
    host: "Volley Social Club",
    price: "$28",
    slotsLeft: 7,
    image: "/courts/volleyball-court.webp",
    tags: ["Mixed teams", "Social"],
  },
  {
    title: "Strength Court Prep",
    href: "/clubs/strength-court-club",
    sport: "Training",
    level: "All levels",
    day: "Thursday",
    time: "18:00 - 18:45",
    venue: "Fitness Studio",
    host: "Strength & Court Club",
    price: "$20",
    slotsLeft: 8,
    image: "/courts/fitness-studio.webp",
    tags: ["Gym", "Trainer"],
  },
]

const clubRhythms = [
  {
    title: "Pick your sport",
    description:
      "Filter open sessions by sport, level, and available slots so the game feels right from the start.",
    icon: Users,
  },
  {
    title: "Join a confirmed slot",
    description:
      "Choose a session with clear date, time, home court, and host before you join the group.",
    icon: CalendarDays,
  },
  {
    title: "Meet and play",
    description:
      "Arrive at the meeting point, meet the crew, and keep the next session easy to repeat.",
    icon: Trophy,
  },
]

export default function ClubsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <ClubsHero />
      <MainBarengBoard sessions={mainBarengSessions} />
      <ClubRhythm />
      <ClubCta />
      <SiteFooter />
    </main>
  )
}

function ClubsHero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <Image
        src="/courts/futsal-arena.webp"
        alt="Players joining an Open Play sport session"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/72 via-black/42 to-black/16" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/62 via-transparent to-black/35" />
      <SiteHeader navItems={navItems} menuItems={menuItems} />

      <div className="mx-auto flex min-h-screen max-w-7xl items-end px-4 pt-36 pb-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <ScrollReveal amount={0.05} direction="left">
            <p className="text-lg font-medium text-primary">Open Play</p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.05} direction="left">
            <h1 className="mt-5 text-4xl font-normal text-balance text-white sm:text-7xl">
              Find your game, meet the crew,{" "}
              <span className="font-semibold">play today.</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.1} direction="left">
            <p className="mt-6 max-w-2xl text-base leading-7 text-pretty text-white/82 sm:text-lg">
              No team yet? Join open sessions across futsal, tennis, basketball,
              badminton, volleyball, and trainer-led conditioning.
            </p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.15} direction="left">
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="#sessions">
                  Browse Sessions
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/courts">View Courts</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function ClubRhythm() {
  return (
    <section
      id="how-it-works"
      className="bg-secondary px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">How it works</p>
          </ScrollReveal>
          <ScrollReveal delay={0.05} direction="left">
            <h2 className="mt-5 max-w-2xl text-3xl font-normal text-balance sm:text-5xl">
              Simple ways to{" "}
              <span className="font-semibold">join a game today.</span>
            </h2>
          </ScrollReveal>
        </div>

        <div>
          {clubRhythms.map((item, index) => {
            const Icon = item.icon

            return (
              <ScrollReveal
                key={item.title}
                delay={index * 0.06}
                direction="right"
              >
                <article className="grid gap-5 border-b border-border py-7 first:pt-0 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                  <span className="flex size-11 items-center justify-center rounded-full bg-background text-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-medium text-balance">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <Link
                    href="/#contact"
                    aria-label={`Contact us about ${item.title}`}
                    className="flex size-11 items-center justify-center rounded-full bg-background text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </Link>
                </article>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ClubCta() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Card className="relative min-h-[420px] overflow-hidden py-0">
          <Image
            src="/courts/volleyball-court.webp"
            alt="Sport center club event on a court"
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/84 to-background/20" />
          <div className="relative z-10 flex min-h-[420px] items-center p-6 sm:p-10 lg:p-12">
            <div className="max-w-xl">
              <ScrollReveal direction="left">
                <p className="text-lg font-medium text-primary">
                  Host a session
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.05} direction="left">
                <h2 className="mt-5 text-3xl font-normal text-balance sm:text-5xl">
                  Turn your group chat into{" "}
                  <span className="font-semibold">a real game slot.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1} direction="left">
                <p className="mt-4 max-w-md leading-7 text-muted-foreground">
                  Create an Open Play session, reserve a court, set the level,
                  and let players join without messy scheduling.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.15} direction="left">
                <Button asChild size="lg" className="mt-8">
                  <Link href="/#contact">
                    Create Session
                    <ArrowRight data-icon="inline-end" />
                  </Link>
                </Button>
              </ScrollReveal>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}

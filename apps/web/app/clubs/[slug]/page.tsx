import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CircleDollarSign,
  Clock3,
  MapPin,
  Star,
  Trophy,
  UserRound,
  Users,
} from "lucide-react"

import { MainBarengJoinPanel } from "@/components/main-bareng-join-panel"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { api } from "@/lib/api-client"
import type { Club } from "@playo/shared-types"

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
  { label: "Overview", href: "#overview" },
  { label: "Players", href: "#players" },
  { label: "Schedule", href: "#schedule" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "/#contact" },
]

type ClubDetailPageProps = {
  params: Promise<{
    slug: string
  }>
}

// Club data comes from the API, so render this on every request instead of
// pre-rendering it once at build time.
export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: ClubDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const club = await api.clubs.bySlug(slug)

  if (!club) {
    return {
      title: "Session Not Found - PlayO",
    }
  }

  return {
    title: `${club.eventTitle} - Open Play`,
    description: club.summary,
  }
}

export default async function ClubDetailPage({ params }: ClubDetailPageProps) {
  const { slug } = await params
  const club = await api.clubs.bySlug(slug)

  if (!club) {
    notFound()
  }

  const allClubs = await api.clubs.list()
  const relatedClubs = allClubs
    .filter((relatedClub) => relatedClub.slug !== club.slug)
    .slice(0, 3)

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <MainBarengHero club={club} />
      <MainBarengOverview club={club} />
      <MainBarengSchedule club={club} />
      <MainBarengReviews club={club} />
      <RelatedMainBareng clubs={relatedClubs} />
      <SiteFooter />
    </main>
  )
}

function MainBarengHero({ club }: { club: Club }) {
  const heroFacts = [
    {
      label: "Date",
      value: club.eventDate,
      icon: CalendarDays,
    },
    {
      label: "Time",
      value: club.eventTime,
      icon: Clock3,
    },
    {
      label: "Players",
      value: `${club.joined}/${club.capacity} joined`,
      icon: Users,
    },
    {
      label: "Price",
      value: `${club.price}/player`,
      icon: CircleDollarSign,
    },
  ]

  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <Image
        src={club.image}
        alt={`${club.eventTitle} Open Play session`}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/78 via-black/46 to-black/14" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-black/38" />
      <SiteHeader navItems={navItems} menuItems={menuItems} />

      <div className="mx-auto flex min-h-screen max-w-7xl items-end px-4 pt-36 pb-12 sm:px-6 lg:px-8">
        <div className="w-full">
          <ScrollReveal amount={0.05} direction="left">
            <Link
              href="/clubs"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to Open Play
            </Link>
          </ScrollReveal>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-end">
            <div className="max-w-4xl">
              <ScrollReveal amount={0.05} delay={0.05} direction="left">
                <p className="text-lg font-medium text-primary">
                  Open Play · {club.sport}
                </p>
              </ScrollReveal>
              <ScrollReveal amount={0.05} delay={0.1} direction="left">
                <h1 className="mt-5 text-4xl font-normal text-balance text-white sm:text-7xl">
                  {club.eventTitle}
                </h1>
              </ScrollReveal>
              <ScrollReveal amount={0.05} delay={0.15} direction="left">
                <p className="mt-6 max-w-2xl text-base leading-7 text-pretty text-white/82 sm:text-lg">
                  Hosted by {club.organizer}. {club.summary}
                </p>
              </ScrollReveal>
              <ScrollReveal amount={0.05} delay={0.2} direction="left">
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link href="#join">
                      Request to Join
                      <ArrowRight data-icon="inline-end" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <Link href={club.homeCourtHref}>View Court</Link>
                  </Button>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal amount={0.05} delay={0.12} direction="right">
              <Card className="bg-background/92 backdrop-blur">
                <CardHeader>
                  <CardTitle>Session snapshot</CardTitle>
                  <CardDescription>
                    Clear slot, host, and player quota before you join.
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  {heroFacts.map((fact) => {
                    const Icon = fact.icon

                    return (
                      <div key={fact.label} className="flex items-start gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm text-muted-foreground">
                            {fact.label}
                          </p>
                          <p className="mt-0.5 font-medium">{fact.value}</p>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function MainBarengOverview({ club }: { club: Club }) {
  const details = [
    {
      label: "Venue",
      value: club.location,
      helper: club.address,
      icon: MapPin,
    },
    {
      label: "Meeting point",
      value: club.meetingPoint,
      helper: "Arrive 10 minutes before the session starts.",
      icon: Clock3,
    },
    {
      label: "Host",
      value: club.organizer,
      helper: `Created by ${club.createdBy}`,
      icon: UserRound,
    },
    {
      label: "Level",
      value: club.level,
      helper: `${club.capacity - club.joined} open slots available.`,
      icon: Trophy,
    },
  ]

  return (
    <section id="overview" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_24rem] lg:items-start">
        <div className="grid gap-6">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <ScrollReveal direction="left">
                <p className="text-lg font-medium text-primary">
                  Session details
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.05} direction="left">
                <h2 className="mt-5 text-3xl font-normal text-balance sm:text-5xl">
                  Everything you need before{" "}
                  <span className="font-semibold">showing up.</span>
                </h2>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.1} direction="right">
              <p className="max-w-2xl leading-7 text-muted-foreground">
                {club.description} The session is designed for clear slots,
                transparent player count, and an easy host approval flow.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {details.map((detail, index) => {
              const Icon = detail.icon

              return (
                <ScrollReveal
                  key={detail.label}
                  delay={index * 0.05}
                  direction={index % 2 === 0 ? "left" : "right"}
                >
                  <Card size="sm" className="min-h-full">
                    <CardContent className="flex items-start gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {detail.label}
                        </p>
                        <h3 className="mt-2 text-xl font-medium text-balance">
                          {detail.value}
                        </h3>
                        <p className="mt-2 leading-6 text-muted-foreground">
                          {detail.helper}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              )
            })}
          </div>

          <PlayersCard club={club} />

          <ScrollReveal direction="up">
            <Card>
              <CardHeader>
                <CardTitle>What you get</CardTitle>
                <CardDescription>
                  Main bareng stays simple: join the slot, meet the crew, and
                  keep the next game easy to repeat.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                {club.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                    <span className="font-medium">{benefit}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="right">
          <MainBarengJoinPanel
            capacity={club.capacity}
            eventDate={club.eventDate}
            eventTime={club.eventTime}
            joined={club.joined}
            location={club.location}
            paymentNote={club.paymentNote}
            price={club.price}
            slug={club.slug}
            sport={club.sport}
          />
        </ScrollReveal>
      </div>
    </section>
  )
}

function PlayersCard({ club }: { club: Club }) {
  const players = getPlayers(club)
  const progress = Math.round((club.joined / club.capacity) * 100)

  return (
    <ScrollReveal direction="up">
      <Card id="players">
        <CardHeader>
          <CardTitle>Players joining</CardTitle>
          <CardDescription>
            Current confirmed players for this session. The host will balance
            teams before start time.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-4xl font-medium">
                {club.joined}
                <span className="text-base text-muted-foreground">
                  /{club.capacity}
                </span>
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {club.capacity - club.joined} slots still open
              </p>
            </div>
            <div className="flex -space-x-2">
              {players.slice(0, 6).map((player) => (
                <span
                  key={player.name}
                  className="flex size-11 items-center justify-center rounded-full border-2 border-background bg-secondary text-sm font-medium text-secondary-foreground"
                >
                  {getInitials(player.name)}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {players.slice(0, 6).map((player) => (
              <div
                key={player.name}
                className="flex items-center justify-between gap-3 rounded-[min(var(--radius-3xl),20px)] bg-secondary p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full bg-background text-sm font-medium">
                    {getInitials(player.name)}
                  </span>
                  <div>
                    <p className="font-medium">{player.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {player.role}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">{player.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </ScrollReveal>
  )
}

function MainBarengSchedule({ club }: { club: Club }) {
  return (
    <section id="schedule" className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div>
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">Session flow</p>
          </ScrollReveal>
          <ScrollReveal delay={0.05} direction="left">
            <h2 className="mt-5 max-w-2xl text-3xl font-normal text-balance sm:text-5xl">
              Arrive, warm up, then{" "}
              <span className="font-semibold">play with the group.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1} direction="left">
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
              Bring your own gear, check in with the host, and follow the
              session rhythm so everyone gets fair playing time.
            </p>
          </ScrollReveal>
        </div>

        <div>
          {club.sessions.map((session, index) => (
            <ScrollReveal
              key={session.title}
              delay={index * 0.06}
              direction="right"
            >
              <Link
                href="#join"
                className="group grid gap-5 border-b border-border py-7 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">{session.day}</Badge>
                    <span className="text-sm font-medium text-muted-foreground">
                      {session.time}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-medium text-balance">
                    {session.title}
                  </h3>
                  <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
                    {session.description}
                  </p>
                </div>
                <span className="flex size-11 items-center justify-center rounded-full bg-background text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowRight className="size-5" aria-hidden="true" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function MainBarengReviews({ club }: { club: Club }) {
  return (
    <section id="reviews" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">Players feedback</p>
            <h2 className="mt-5 max-w-2xl text-3xl font-normal text-balance sm:text-5xl">
              What players say about{" "}
              <span className="font-semibold">{club.organizer}</span>.
            </h2>
            <div className="mt-8 rounded-[min(var(--radius-4xl),24px)] bg-secondary p-6">
              <div className="flex items-end gap-3">
                <span className="text-5xl font-medium">4.8</span>
                <span className="pb-2 text-muted-foreground">/5 rating</span>
              </div>
              <div className="mt-4 flex gap-1 text-foreground">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-5 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 md:grid-cols-2">
            {club.reviews.map((review, index) => (
              <ScrollReveal
                key={review.name}
                delay={index * 0.06}
                direction={index % 2 === 0 ? "right" : "left"}
              >
                <Card size="sm" className="min-h-full justify-between">
                  <CardHeader>
                    <div className="flex gap-1 text-foreground">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className="size-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-7 text-pretty">
                      &quot;{review.quote}&quot;
                    </p>
                    <div className="mt-8 flex items-center gap-3">
                      <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-sm font-medium text-secondary-foreground">
                        {getInitials(review.name)}
                      </span>
                      <span>
                        <span className="block font-medium">{review.name}</span>
                        <span className="block text-sm text-muted-foreground">
                          {review.role}
                        </span>
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function RelatedMainBareng({ clubs }: { clubs: Club[] }) {
  return (
    <section id="related" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">More Open Play</p>
            <h2 className="mt-5 max-w-4xl text-3xl font-normal text-balance sm:text-5xl">
              Find another session{" "}
              <span className="font-semibold">that fits your week.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08} direction="right">
            <Button asChild size="lg">
              <Link href="/clubs">View Sessions</Link>
            </Button>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {clubs.map((club, index) => (
            <ScrollReveal
              key={club.slug}
              delay={index * 0.05}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <Card className="group overflow-hidden py-0">
                <Link
                  href={`/clubs/${club.slug}`}
                  className="relative block aspect-[4/5]"
                >
                  <Image
                    src={club.image}
                    alt={club.eventTitle}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/18 to-black/12" />
                  <div className="absolute inset-0 flex flex-col justify-between p-5 text-white sm:p-6">
                    <div>
                      <Badge variant="secondary">{club.sport}</Badge>
                      <h3 className="mt-4 text-2xl font-semibold text-balance">
                        {club.eventTitle}
                      </h3>
                    </div>
                    <div className="flex items-end justify-between gap-4">
                      <p className="max-w-xs text-sm leading-6 text-white/80">
                        {club.eventDate} · {club.price}/player
                      </p>
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <ArrowRight className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function getPlayers(club: Club) {
  const roster = [
    { name: club.createdBy, role: "Host", status: "Host" },
    { name: "Rio Aditya", role: "Player", status: "Joined" },
    { name: "Maya Santoso", role: "Player", status: "Joined" },
    { name: "Bima Renaldi", role: "Player", status: "Joined" },
    { name: "Nadia Prameswari", role: "Player", status: "Joined" },
    { name: "Jason Kim", role: "Player", status: "Joined" },
    { name: "Linda Garcia", role: "Player", status: "Joined" },
    { name: "Raka Putra", role: "Player", status: "Joined" },
    { name: "Andre Wijaya", role: "Player", status: "Joined" },
    { name: "Salsa Maharani", role: "Player", status: "Joined" },
    { name: "Kevin Hartono", role: "Player", status: "Joined" },
  ]

  return roster.slice(0, club.joined)
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

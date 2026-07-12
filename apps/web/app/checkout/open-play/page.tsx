import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react"

import { CheckoutForm } from "@/components/checkout-form"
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
import { Separator } from "@/components/ui/separator"
import { api } from "@/lib/api-client"
import type { Club } from "@playo/shared-types"

export const metadata: Metadata = {
  title: "Open Play Checkout - PlayO",
  description:
    "Confirm your Open Play session, host approval, player role, and payment at PlayO.",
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
  { label: "Payment", href: "#payment" },
  { label: "Lineup", href: "#lineup" },
  { label: "Contact", href: "/#contact" },
]

type OpenPlayCheckoutPageProps = {
  searchParams: Promise<{
    club?: string
    level?: string
    role?: string
  }>
}

export default async function OpenPlayCheckoutPage({
  searchParams,
}: OpenPlayCheckoutPageProps) {
  const params = await searchParams
  const clubs = await api.clubs.list()
  const club =
    (params.club ? await api.clubs.bySlug(params.club) : null) ?? clubs[0]
  const level = params.level ?? club.level
  const role = params.role ?? "Player"
  const bookingDetailHref = `/booking-detail?${new URLSearchParams({
    type: "open-play",
    club: club.slug,
    level,
    role,
  })}`

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <OpenPlayHero club={club} level={level} role={role} />
      <section id="payment" className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
          <div className="grid gap-6">
            <HostApproval club={club} level={level} role={role} />
            <LineupCard club={club} />
            <CheckoutForm
              actionHref={bookingDetailHref}
              confirmationText="I understand the host will approve my Open Play request before my spot is confirmed."
              contactDescription="The host and venue team will use this contact for session confirmation."
              ctaLabel="Pay to Join"
              notesDescription="Tell the host anything helpful before teams are balanced."
              notesPlaceholder="Example: coming with one friend"
              title="Open Play total"
              total={`${club.price}/player`}
            />
          </div>

          <ScrollReveal direction="right">
            <OpenPlaySummary club={club} level={level} role={role} />
          </ScrollReveal>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

function OpenPlayHero({
  club,
  level,
  role,
}: {
  club: Club
  level: string
  role: string
}) {
  return (
    <section className="relative isolate min-h-[80vh] overflow-hidden bg-foreground">
      <Image
        src={club.image}
        alt={`${club.eventTitle} Open Play checkout`}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/82 via-black/48 to-black/18" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/72 via-transparent to-black/35" />
      <SiteHeader navItems={navItems} menuItems={menuItems} />

      <div className="mx-auto flex min-h-[80vh] max-w-7xl items-end px-4 pt-36 pb-12 sm:px-6 lg:px-8">
        <div className="grid w-full gap-8 lg:grid-cols-[1fr_24rem] lg:items-end">
          <div className="max-w-4xl">
            <ScrollReveal amount={0.05} direction="left">
              <p className="text-lg font-medium text-primary">
                Open Play Checkout
              </p>
            </ScrollReveal>
            <ScrollReveal amount={0.05} delay={0.05} direction="left">
              <h1 className="mt-5 text-4xl font-normal text-balance text-white sm:text-7xl">
                Confirm your spot in{" "}
                <span className="font-semibold">{club.eventTitle}</span>.
              </h1>
            </ScrollReveal>
            <ScrollReveal amount={0.05} delay={0.1} direction="left">
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/82 sm:text-lg">
                Join as {role.toLowerCase()} at {level.toLowerCase()} level. The
                host will approve your request and balance the lineup before
                play starts.
              </p>
            </ScrollReveal>
            <ScrollReveal amount={0.05} delay={0.15} direction="left">
              <Button asChild size="lg" className="mt-8">
                <Link href="#payment">
                  Continue Payment
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </ScrollReveal>
          </div>

          <ScrollReveal amount={0.05} delay={0.12} direction="right">
            <Card className="bg-background/92 backdrop-blur">
              <CardHeader>
                <CardTitle>Host approval</CardTitle>
                <CardDescription>
                  {club.organizer} · created by {club.createdBy}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm text-muted-foreground">Players</span>
                  <span className="font-medium">
                    {club.joined}/{club.capacity} joined
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{
                      width: `${Math.round((club.joined / club.capacity) * 100)}%`,
                    }}
                  />
                </div>
                <Button asChild size="lg">
                  <Link href="#lineup">View Lineup</Link>
                </Button>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function HostApproval({
  club,
  level,
  role,
}: {
  club: Club
  level: string
  role: string
}) {
  const steps = [
    {
      title: "Request sent to host",
      description: `${club.organizer} checks level, role, and open slots.`,
      icon: MessageCircle,
    },
    {
      title: "Lineup is balanced",
      description: "Players are grouped so the session stays fair and fun.",
      icon: Users,
    },
    {
      title: "Venue confirms spot",
      description: "Payment and arrival details are confirmed before play.",
      icon: ShieldCheck,
    },
  ]

  return (
    <ScrollReveal direction="left">
      <Card>
        <CardHeader>
          <CardTitle>Open Play request</CardTitle>
          <CardDescription>
            This checkout focuses on joining a hosted group, not simply booking
            a private court.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <InfoPill label="Level" value={level} />
            <InfoPill label="Join as" value={role} />
            <InfoPill
              label="Slots left"
              value={`${club.capacity - club.joined}`}
            />
          </div>
          <div className="grid gap-3">
            {steps.map((step) => {
              const Icon = step.icon

              return (
                <div
                  key={step.title}
                  className="grid gap-4 rounded-[min(var(--radius-3xl),20px)] bg-background p-4 sm:grid-cols-[auto_1fr] sm:items-start"
                >
                  <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-medium">{step.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </span>
                  </span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </ScrollReveal>
  )
}

function LineupCard({ club }: { club: Club }) {
  const players = [
    club.createdBy,
    "Rio Aditya",
    "Maya Santoso",
    "Bima Renaldi",
    "Nadia Prameswari",
    "Jason Kim",
  ]

  return (
    <ScrollReveal delay={0.05} direction="left">
      <Card id="lineup">
        <CardHeader>
          <CardTitle>Current lineup</CardTitle>
          <CardDescription>
            Players already confirmed for this Open Play session.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {players.map((player, index) => (
            <div
              key={player}
              className="flex items-center justify-between gap-3 rounded-[min(var(--radius-3xl),20px)] bg-background p-3"
            >
              <span className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-medium">
                  {getInitials(player)}
                </span>
                <span>
                  <span className="block font-medium">{player}</span>
                  <span className="block text-sm text-muted-foreground">
                    {index === 0 ? "Host" : "Player"}
                  </span>
                </span>
              </span>
              <CheckCircle2
                className="size-4 text-primary"
                aria-hidden="true"
              />
            </div>
          ))}
        </CardContent>
      </Card>
    </ScrollReveal>
  )
}

function OpenPlaySummary({
  club,
  level,
  role,
}: {
  club: Club
  level: string
  role: string
}) {
  return (
    <Card className="lg:sticky lg:top-6">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={club.image}
          alt={club.eventTitle}
          fill
          sizes="(min-width: 1024px) 384px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-transparent to-transparent" />
        <Badge className="absolute top-4 left-4">Open Play</Badge>
      </div>
      <CardHeader>
        <CardTitle>{club.eventTitle}</CardTitle>
        <CardDescription>{club.summary}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="grid gap-3">
          <SummaryRow icon={CalendarDays} label="Date" value={club.eventDate} />
          <SummaryRow icon={Clock3} label="Time" value={club.eventTime} />
          <SummaryRow icon={MapPin} label="Venue" value={club.location} />
          <SummaryRow icon={UserRound} label="Host" value={club.organizer} />
        </div>
        <Separator />
        <div className="grid gap-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Level</span>
            <span className="text-right font-medium">{level}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Join as</span>
            <span className="text-right font-medium">{role}</span>
          </div>
        </div>
        <Separator />
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="mt-1 text-4xl font-medium">
              {club.price}
              <span className="text-base text-muted-foreground">/player</span>
            </p>
          </div>
          <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Users className="size-5" aria-hidden="true" />
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[min(var(--radius-3xl),20px)] bg-background p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  )
}

function SummaryRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof CalendarDays
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-0.5 font-medium">{value}</p>
      </div>
    </div>
  )
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

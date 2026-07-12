import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  type LucideIcon,
  MapPin,
  QrCode,
  ShieldCheck,
  Trophy,
  Users,
  WalletCards,
} from "lucide-react"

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

export const metadata: Metadata = {
  title: "Booking Detail - PlayO",
  description:
    "Review PlayO booking details, payment status, schedule, and check-in information.",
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
  { label: "Booking Detail", href: "#detail" },
  { label: "Contact", href: "/#contact" },
]

const membershipPlans = [
  {
    slug: "baseline",
    name: "Baseline",
    price: "$29",
    billing: "/month",
    caption: "Starter",
  },
  {
    slug: "match-point",
    name: "Match Point",
    price: "$59",
    billing: "/month",
    caption: "Most Popular",
  },
  {
    slug: "grand-slam",
    name: "Grand Slam",
    price: "$99",
    billing: "/month",
    caption: "Elite",
  },
]

type BookingDetailPageProps = {
  searchParams: Promise<{
    type?: string
    court?: string
    unit?: string
    date?: string
    time?: string
    club?: string
    level?: string
    role?: string
    plan?: string
  }>
}

type BookingDetail = {
  backHref: string
  backLabel: string
  caption: string
  ctaHref: string
  ctaLabel: string
  description: string
  reference: string
  status: string
  title: string
  total: string
  details: {
    label: string
    value: string
    icon: LucideIcon
  }[]
  timeline: {
    title: string
    description: string
  }[]
}

export default async function BookingDetailPage({
  searchParams,
}: BookingDetailPageProps) {
  const params = await searchParams
  const booking = await getBookingDetail(params)

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader navItems={navItems} menuItems={menuItems} tone="light" />

      <section
        id="detail"
        className="mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8"
      >
        <ScrollReveal direction="left">
          <Link
            href={booking.backHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            {booking.backLabel}
          </Link>
        </ScrollReveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
          <div className="grid gap-6">
            <ScrollReveal direction="left">
              <div>
                <p className="text-lg font-medium text-primary">
                  Booking Detail
                </p>
                <h1 className="mt-5 max-w-4xl text-4xl font-normal text-balance sm:text-7xl">
                  {booking.title}
                </h1>
                <p className="mt-6 max-w-2xl leading-7 text-muted-foreground">
                  {booking.description}
                </p>
              </div>
            </ScrollReveal>

            <BookingStatus booking={booking} />
            <BookingInformation booking={booking} />
            <BookingTimeline booking={booking} />
          </div>

          <ScrollReveal direction="right">
            <BookingReceipt booking={booking} />
          </ScrollReveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

function BookingStatus({ booking }: { booking: BookingDetail }) {
  return (
    <ScrollReveal delay={0.05} direction="left">
      <Card>
        <CardContent className="grid gap-5 sm:grid-cols-[auto_1fr_auto] sm:items-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <CheckCircle2 className="size-6" aria-hidden="true" />
          </span>
          <div>
            <Badge>{booking.caption}</Badge>
            <h2 className="mt-3 text-2xl font-medium">{booking.status}</h2>
            <p className="mt-2 text-muted-foreground">
              Reference: {booking.reference}
            </p>
          </div>
          <Button asChild size="lg">
            <Link href={booking.ctaHref}>
              {booking.ctaLabel}
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </ScrollReveal>
  )
}

function BookingInformation({ booking }: { booking: BookingDetail }) {
  return (
    <ScrollReveal delay={0.1} direction="left">
      <Card>
        <CardHeader>
          <CardTitle>Booking information</CardTitle>
          <CardDescription>
            Keep this detail handy for arrival and payment confirmation.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          {booking.details.map((detail) => {
            const Icon = detail.icon

            return (
              <div
                key={detail.label}
                className="flex items-start gap-3 rounded-[min(var(--radius-3xl),20px)] bg-secondary p-4"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">
                    {detail.label}
                  </p>
                  <p className="mt-1 font-medium">{detail.value}</p>
                </div>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </ScrollReveal>
  )
}

function BookingTimeline({ booking }: { booking: BookingDetail }) {
  return (
    <ScrollReveal delay={0.15} direction="left">
      <Card>
        <CardHeader>
          <CardTitle>Next steps</CardTitle>
          <CardDescription>
            What happens after this booking request is created.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {booking.timeline.map((item, index) => (
            <div
              key={item.title}
              className="grid gap-4 border-b border-border py-5 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[auto_1fr]"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-sm font-medium text-secondary-foreground">
                {index + 1}
              </span>
              <div>
                <h3 className="font-medium">{item.title}</h3>
                <p className="mt-1 leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </ScrollReveal>
  )
}

function BookingReceipt({ booking }: { booking: BookingDetail }) {
  return (
    <Card className="lg:sticky lg:top-6">
      <CardHeader>
        <div className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </div>
        <CardTitle>Receipt summary</CardTitle>
        <CardDescription>{booking.reference}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="mt-1 text-4xl font-medium">{booking.total}</p>
          </div>
          <Badge variant="secondary">Pending capture</Badge>
        </div>

        <Separator />

        <div className="grid gap-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Payment</span>
            <span className="font-medium">Card selected</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Status</span>
            <span className="font-medium">{booking.status}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Confirmation</span>
            <span className="font-medium">Venue review</span>
          </div>
        </div>

        <div className="grid place-items-center rounded-[min(var(--radius-3xl),20px)] bg-secondary p-8 text-center">
          <QrCode className="size-20" aria-hidden="true" />
          <p className="mt-4 text-sm font-medium">Show at front desk</p>
          <p className="mt-1 text-sm text-muted-foreground">
            QR placeholder for booking check-in.
          </p>
        </div>

        <Button asChild size="lg">
          <Link href={booking.ctaHref}>{booking.ctaLabel}</Link>
        </Button>
      </CardContent>
    </Card>
  )
}

async function getBookingDetail(
  params: Awaited<BookingDetailPageProps["searchParams"]>
): Promise<BookingDetail> {
  if (params.type === "open-play") {
    return getOpenPlayBooking(params)
  }

  if (params.type === "membership") {
    return getMembershipBooking(params)
  }

  return getCourtBooking(params)
}

async function getCourtBooking(
  params: Awaited<BookingDetailPageProps["searchParams"]>
): Promise<BookingDetail> {
  const courts = await api.courts.list()
  const court =
    (params.court ? await api.courts.bySlug(params.court) : null) ??
    courts[0]
  const unit =
    court.units.find((item) => item.id === params.unit) ?? court.units[0]
  const date = params.date ?? "Today"
  const time = params.time ?? "06:00 - 07:00"
  const total = unit.price.replace("/hr", "")

  return {
    backHref: `/courts/${court.slug}`,
    backLabel: "Back to court",
    caption: "Court Rental",
    ctaHref: "/courts",
    ctaLabel: "Book Another Court",
    description:
      "Your court rental request has been created. The venue team will review the selected slot before payment capture.",
    reference: "SC-COURT-260701",
    status: "Waiting for venue confirmation",
    title: `${court.title} booking`,
    total,
    details: [
      { label: "Court", value: court.title, icon: Trophy },
      { label: "Area", value: unit.name, icon: MapPin },
      { label: "Date", value: date, icon: CalendarDays },
      { label: "Time", value: time, icon: Clock3 },
    ],
    timeline: [
      {
        title: "Venue checks availability",
        description: "PlayO confirms the selected court and time window.",
      },
      {
        title: "Payment is captured",
        description:
          "Your payment is finalized after the court slot is approved.",
      },
      {
        title: "Arrive and check in",
        description: "Show this booking detail at the front desk before play.",
      },
    ],
  }
}

async function getOpenPlayBooking(
  params: Awaited<BookingDetailPageProps["searchParams"]>
): Promise<BookingDetail> {
  const clubs = await api.clubs.list()
  const club =
    (params.club ? await api.clubs.bySlug(params.club) : null) ?? clubs[0]
  const level = params.level ?? club.level
  const role = params.role ?? "Player"

  return {
    backHref: `/clubs/${club.slug}`,
    backLabel: "Back to Open Play",
    caption: "Open Play",
    ctaHref: "/clubs",
    ctaLabel: "Explore Sessions",
    description:
      "Your Open Play request is ready for host review. The host will balance the lineup before confirming your spot.",
    reference: "SC-OPEN-260701",
    status: "Waiting for host approval",
    title: club.eventTitle,
    total: `${club.price}/player`,
    details: [
      { label: "Date", value: club.eventDate, icon: CalendarDays },
      { label: "Time", value: club.eventTime, icon: Clock3 },
      { label: "Venue", value: club.location, icon: MapPin },
      { label: "Role", value: `${role} · ${level}`, icon: Users },
    ],
    timeline: [
      {
        title: "Host reviews request",
        description: `${club.organizer} checks your level, role, and available slots.`,
      },
      {
        title: "Lineup is confirmed",
        description: "Players are grouped so the session stays balanced.",
      },
      {
        title: "Meet the group",
        description: `Arrive at ${club.meetingPoint.toLowerCase()} before play starts.`,
      },
    ],
  }
}

function getMembershipBooking(
  params: Awaited<BookingDetailPageProps["searchParams"]>
): BookingDetail {
  const plan =
    membershipPlans.find((item) => item.slug === params.plan) ??
    membershipPlans[1]

  return {
    backHref: "/price",
    backLabel: "Back to membership",
    caption: "Membership",
    ctaHref: "/price",
    ctaLabel: "View Plans",
    description:
      "Your membership setup is ready. PlayO will activate access after billing confirmation.",
    reference: "SC-MEMBER-260701",
    status: "Membership activation pending",
    title: `${plan.name} membership`,
    total: `${plan.price}${plan.billing}`,
    details: [
      { label: "Plan", value: plan.name, icon: Trophy },
      { label: "Tier", value: plan.caption, icon: Users },
      { label: "Billing", value: "Monthly", icon: CreditCard },
      {
        label: "Access",
        value: "Courts, Open Play, and training",
        icon: WalletCards,
      },
    ],
    timeline: [
      {
        title: "Billing is reviewed",
        description:
          "Your monthly membership payment is prepared for activation.",
      },
      {
        title: "Member access opens",
        description:
          "Court booking, Open Play, and training access are enabled.",
      },
      {
        title: "Start your routine",
        description: "Book your first court or join an Open Play session.",
      },
    ],
  }
}

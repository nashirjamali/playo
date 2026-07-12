import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Dumbbell,
  MapPin,
  Trophy,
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
import type { CourtUnit } from "@playo/shared-types"

export const metadata: Metadata = {
  title: "Court Rental Checkout - PlayO",
  description:
    "Confirm court rental schedule, court area, add-ons, and payment details at PlayO.",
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
  { label: "Summary", href: "#summary" },
  { label: "Contact", href: "/#contact" },
]

const addOns = [
  "Private coach add-on",
  "Locker room access",
  "Equipment support",
  "Recurring slot request",
]

type CourtCheckoutPageProps = {
  searchParams: Promise<{
    court?: string
    unit?: string
    date?: string
    time?: string
  }>
}

export default async function CourtCheckoutPage({
  searchParams,
}: CourtCheckoutPageProps) {
  const params = await searchParams
  const courts = await api.courts.list()
  const court =
    (params.court ? await api.courts.bySlug(params.court) : null) ??
    courts[0]
  const selectedUnit =
    court.units.find((unit) => unit.id === params.unit) ?? court.units[0]
  const selectedDate = params.date ?? "Today"
  const selectedTime = params.time ?? "06:00 - 07:00"
  const total = getUnitPrice(selectedUnit)
  const bookingDetailHref = `/booking-detail?${new URLSearchParams({
    type: "court",
    court: court.slug,
    unit: selectedUnit.id,
    date: selectedDate,
    time: selectedTime,
  })}`

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <CourtCheckoutHero
        courtTitle={court.title}
        image={court.image}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        total={total}
      />
      <section id="payment" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
          <div className="grid gap-6">
            <CourtDetails
              courtTitle={court.title}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              selectedUnit={selectedUnit}
            />
            <CourtAddOns />
            <CheckoutForm
              actionHref={bookingDetailHref}
              confirmationText="I understand the venue team will confirm final court availability before payment is captured."
              contactDescription="Your court receipt and confirmation will be sent to this contact."
              ctaLabel="Pay Court Rental"
              notesDescription="Add court setup, coaching, or arrival preferences."
              notesPlaceholder="Example: add coach for 30 minutes"
              title="Court rental total"
              total={total}
            />
          </div>

          <ScrollReveal direction="right">
            <CourtOrderSummary
              courtTitle={court.title}
              image={court.image}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              selectedUnit={selectedUnit}
              total={total}
            />
          </ScrollReveal>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

function CourtCheckoutHero({
  courtTitle,
  image,
  selectedDate,
  selectedTime,
  total,
}: {
  courtTitle: string
  image: string
  selectedDate: string
  selectedTime: string
  total: string
}) {
  return (
    <section className="relative isolate min-h-[76vh] overflow-hidden">
      <Image
        src={image}
        alt={`${courtTitle} checkout`}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/78 via-black/48 to-black/16" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/68 via-transparent to-black/35" />
      <SiteHeader navItems={navItems} menuItems={menuItems} />

      <div className="mx-auto flex min-h-[76vh] max-w-7xl items-end px-4 pt-36 pb-12 sm:px-6 lg:px-8">
        <div className="grid w-full gap-8 lg:grid-cols-[1fr_22rem] lg:items-end">
          <div className="max-w-4xl">
            <ScrollReveal amount={0.05} direction="left">
              <p className="text-lg font-medium text-primary">
                Court Rental Checkout
              </p>
            </ScrollReveal>
            <ScrollReveal amount={0.05} delay={0.05} direction="left">
              <h1 className="mt-5 text-4xl font-normal text-balance text-white sm:text-7xl">
                Lock in your <span className="font-semibold">court time.</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal amount={0.05} delay={0.1} direction="left">
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/82 sm:text-lg">
                Confirm the selected court, date, and time before sending the
                payment request to the venue team.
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
                <CardTitle>{courtTitle}</CardTitle>
                <CardDescription>
                  {selectedDate} · {selectedTime}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Estimated</p>
                  <p className="mt-1 text-4xl font-medium">{total}</p>
                </div>
                <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <CalendarDays className="size-5" aria-hidden="true" />
                </span>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function CourtDetails({
  courtTitle,
  selectedDate,
  selectedTime,
  selectedUnit,
}: {
  courtTitle: string
  selectedDate: string
  selectedTime: string
  selectedUnit: CourtUnit
}) {
  const details = [
    { label: "Court", value: courtTitle, icon: Trophy },
    { label: "Area", value: selectedUnit.name, icon: MapPin },
    { label: "Date", value: selectedDate, icon: CalendarDays },
    { label: "Time", value: selectedTime, icon: Clock3 },
  ]

  return (
    <ScrollReveal direction="left">
      <Card>
        <CardHeader>
          <CardTitle>Booking details</CardTitle>
          <CardDescription>
            A focused checkout for court rental, with schedule and court area
            shown up front.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          {details.map((detail) => {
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

function CourtAddOns() {
  return (
    <ScrollReveal delay={0.05} direction="left">
      <Card>
        <CardHeader>
          <CardTitle>Court add-ons</CardTitle>
          <CardDescription>
            Add-ons can be confirmed by the venue after this payment request.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          {addOns.map((addOn) => (
            <div key={addOn} className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <Check className="size-4" aria-hidden="true" />
              </span>
              <span className="font-medium">{addOn}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </ScrollReveal>
  )
}

function CourtOrderSummary({
  courtTitle,
  image,
  selectedDate,
  selectedTime,
  selectedUnit,
  total,
}: {
  courtTitle: string
  image: string
  selectedDate: string
  selectedTime: string
  selectedUnit: CourtUnit
  total: string
}) {
  return (
    <Card id="summary" className="lg:sticky lg:top-6">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={image}
          alt={courtTitle}
          fill
          sizes="(min-width: 1024px) 384px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/64 via-transparent to-transparent" />
        <Badge className="absolute top-4 left-4">Court Rental</Badge>
      </div>
      <CardHeader>
        <CardTitle>{courtTitle}</CardTitle>
        <CardDescription>
          {selectedUnit.name} · {selectedUnit.surface}
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="grid gap-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Date</span>
            <span className="text-right font-medium">{selectedDate}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Time</span>
            <span className="text-right font-medium">{selectedTime}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Duration</span>
            <span className="text-right font-medium">1 hour</span>
          </div>
        </div>
        <Separator />
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="mt-1 text-4xl font-medium">{total}</p>
          </div>
          <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Dumbbell className="size-5" aria-hidden="true" />
          </span>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">
          Payment is only captured after PlayO confirms final court
          availability.
        </p>
      </CardContent>
    </Card>
  )
}

function getUnitPrice(unit: CourtUnit) {
  return unit.price.replace("/hr", "")
}

import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check, Star } from "lucide-react"

import { CourtBookingPanel } from "@/components/court-booking-panel"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { api } from "@/lib/api-client"
import type { Court } from "@playo/shared-types"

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
  { label: "Booking", href: "#booking" },
  { label: "Details", href: "#details" },
  { label: "Reviews", href: "#reviews" },
  { label: "Related Courts", href: "#related" },
  { label: "Contact", href: "/#contact" },
]

type CourtDetailPageProps = {
  params: Promise<{
    slug: string
  }>
}

// Court data comes from the API, so render this on every request instead of
// pre-rendering it once at build time.
export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: CourtDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const court = await api.courts.bySlug(slug)

  if (!court) {
    return {
      title: "Court Not Found - PlayO",
    }
  }

  return {
    title: `${court.title} - PlayO`,
    description: court.summary,
  }
}

export default async function CourtDetailPage({
  params,
}: CourtDetailPageProps) {
  const { slug } = await params
  const court = await api.courts.bySlug(slug)

  if (!court) {
    notFound()
  }

  const allCourts = await api.courts.list()
  const relatedCourts = allCourts
    .filter((relatedCourt) => relatedCourt.slug !== court.slug)
    .slice(0, 3)

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <CourtHero court={court} />
      <CourtBookingPanel court={court} />
      <CourtDetails court={court} />
      <CourtReviews court={court} />
      <RelatedCourts courts={relatedCourts} />
      <SiteFooter />
    </main>
  )
}

function CourtHero({ court }: { court: Court }) {
  return (
    <section className="relative isolate min-h-[82vh] overflow-hidden">
      <Image
        src={court.image}
        alt={`${court.title} at PlayO`}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/76 via-black/46 to-black/18" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/68 via-transparent to-black/35" />
      <SiteHeader navItems={navItems} menuItems={menuItems} />

      <div className="mx-auto flex min-h-[82vh] max-w-7xl items-end px-4 pt-36 pb-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <ScrollReveal amount={0.05} direction="left">
            <Link
              href="/courts"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to courts
            </Link>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.05} direction="left">
            <p className="mt-7 text-lg font-medium text-primary">
              {court.category}
            </p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.1} direction="left">
            <h1 className="mt-5 text-4xl font-normal text-balance text-white sm:text-7xl">
              Book <span className="font-semibold">{court.title}</span> for your
              next session.
            </h1>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.15} direction="left">
            <p className="mt-6 max-w-2xl text-base leading-7 text-pretty text-white/82 sm:text-lg">
              {court.summary}
            </p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.2} direction="left">
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="#booking">
                  Start Booking
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/courts">View All Courts</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function CourtDetails({ court }: { court: Court }) {
  return (
    <section id="details" className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-start">
        <ScrollReveal direction="left">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[min(var(--radius-4xl),24px)] bg-muted shadow-sm ring-1 ring-foreground/5">
            <Image
              src={court.image}
              alt={`${court.title} details`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-transparent to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 flex flex-wrap gap-2">
              <Badge variant="secondary">{court.surface}</Badge>
              <Badge variant="secondary">{court.priceRange}</Badge>
            </div>
          </div>
        </ScrollReveal>

        <div>
          <ScrollReveal direction="right">
            <p className="text-lg font-medium text-primary">Court details</p>
            <h2 className="mt-5 max-w-2xl text-3xl font-normal text-balance sm:text-5xl">
              Know the space before{" "}
              <span className="font-semibold">you book.</span>
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
              {court.description}
            </p>
          </ScrollReveal>

          <div className="mt-8 grid gap-4">
            <ScrollReveal delay={0.05} direction="right">
              <Card>
                <CardHeader>
                  <CardTitle>Best for</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {court.bestFor.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.1} direction="right">
              <Card>
                <CardHeader>
                  <CardTitle>Facilities</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2">
                  {court.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-3">
                      <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                        <Check className="size-4" aria-hidden="true" />
                      </span>
                      <span className="font-medium">{amenity}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.15} direction="right">
              <Card>
                <CardHeader>
                  <CardTitle>Booking notes</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  {court.bookingNotes.map((note, index) => (
                    <p
                      key={note}
                      className="border-b border-border pb-4 leading-7 text-muted-foreground"
                    >
                      <span className="mr-3 text-sm font-medium text-primary">
                        0{index + 1}
                      </span>
                      {note}
                    </p>
                  ))}
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}

const reviewTemplates = [
  {
    name: "Nadia Prameswari",
    role: "Regular Member",
    rating: 5,
    quote:
      "Booking is clear, the court team confirms fast, and the session starts on time without extra back-and-forth.",
  },
  {
    name: "Rio Aditya",
    role: "Club Captain",
    rating: 5,
    quote:
      "The schedule view makes it easy to pick a slot for the whole group. We can plan our weekly games much faster now.",
  },
  {
    name: "Maya Santoso",
    role: "Event Organizer",
    rating: 4,
    quote:
      "Facilities are clean, staff are helpful, and the booking flow gives enough detail before we reserve the space.",
  },
]

function CourtReviews({ court }: { court: Court }) {
  return (
    <section id="reviews" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">Reviews</p>
            <h2 className="mt-5 max-w-2xl text-3xl font-normal text-balance sm:text-5xl">
              Players who booked{" "}
              <span className="font-semibold">{court.title}</span>.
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
              <p className="mt-4 leading-7 text-muted-foreground">
                Based on court bookings, club sessions, and trainer-supported
                routines.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 md:grid-cols-3">
            {reviewTemplates.map((review, index) => (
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
                          className={
                            starIndex < review.rating
                              ? "size-4 fill-current"
                              : "size-4 text-muted-foreground"
                          }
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

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function RelatedCourts({ courts }: { courts: Court[] }) {
  return (
    <section id="related" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">Related courts</p>
            <h2 className="mt-5 max-w-4xl text-3xl font-normal text-balance sm:text-5xl">
              Explore more spaces for{" "}
              <span className="font-semibold">your next session.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08} direction="right">
            <Button asChild size="lg">
              <Link href="/courts">View All Courts</Link>
            </Button>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {courts.map((court, index) => (
            <ScrollReveal
              key={court.slug}
              delay={index * 0.05}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <Card className="group overflow-hidden py-0">
                <Link
                  href={`/courts/${court.slug}`}
                  className="relative block aspect-[4/5]"
                >
                  <Image
                    src={court.image}
                    alt={court.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10" />
                  <div className="absolute inset-0 flex flex-col justify-between p-5 text-white sm:p-6">
                    <div>
                      <Badge variant="secondary">{court.category}</Badge>
                      <h3 className="mt-4 text-2xl font-semibold text-balance">
                        {court.title}
                      </h3>
                    </div>
                    <div className="flex items-end justify-between gap-4">
                      <p className="max-w-xs text-sm leading-6 text-white/80">
                        {court.priceRange} · {court.capacity}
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

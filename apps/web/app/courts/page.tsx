import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock3, MapPin, Users } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { api } from "@/lib/api-client"
import type { Court } from "@playo/shared-types"

export const metadata: Metadata = {
  title: "Courts & Facilities - PlayO",
  description:
    "Explore PlayO courts, training areas, prices, categories, and booking-ready facilities.",
}

// Court inventory changes over time, so render this on every request
// instead of pre-rendering it once at build time.
export const dynamic = "force-dynamic"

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
  { label: "All Courts", href: "#courts" },
  { label: "Access", href: "#access" },
  { label: "Contact", href: "/#contact" },
]

const accessNotes = [
  {
    title: "Clear booking windows",
    description:
      "Reserve hourly slots, recurring sessions, or member-priority time without extra back-and-forth.",
  },
  {
    title: "Club-ready facilities",
    description:
      "Host open play, ladders, league nights, and community matches across multiple sports.",
  },
  {
    title: "Training support nearby",
    description:
      "Pair court time with strength work, private trainer sessions, and recovery-friendly routines.",
  },
]

export default async function CourtsPage() {
  const courts = await api.courts.list()

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <CourtsHero />
      <CourtsGrid courts={courts} />
      <CourtAccess />
      <CourtsCta />
      <SiteFooter />
    </main>
  )
}

function CourtsHero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <Image
        src="/courts/futsal-arena.webp"
        alt="Sport center court facilities"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/65 via-transparent to-black/35" />
      <SiteHeader navItems={navItems} menuItems={menuItems} />

      <div className="mx-auto flex min-h-screen max-w-7xl items-end px-4 pt-36 pb-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <ScrollReveal amount={0.05} direction="left">
            <p className="text-lg font-medium text-primary">
              Courts & facilities
            </p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.05} direction="left">
            <h1 className="mt-5 text-4xl font-normal text-balance text-white sm:text-7xl">
              Book the right space for{" "}
              <span className="font-semibold">every match and routine.</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.1} direction="left">
            <p className="mt-6 max-w-2xl text-base leading-7 text-pretty text-white/82 sm:text-lg">
              Explore courts, gym access, and training-ready facilities built
              for casual games, club nights, and structured performance work.
            </p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.15} direction="left">
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="#courts">
                  View Courts
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/price">See Membership</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function CourtsGrid({ courts }: { courts: Court[] }) {
  return (
    <section id="courts" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <ScrollReveal direction="left">
              <p className="text-lg font-medium text-primary">All courts</p>
            </ScrollReveal>
            <ScrollReveal delay={0.05} direction="left">
              <h2 className="mt-5 max-w-4xl text-3xl font-normal text-balance sm:text-5xl">
                Choose from courts, arenas, and{" "}
                <span className="font-semibold">training facilities.</span>
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.08} direction="right">
            <Button asChild size="lg">
              <Link href="/checkout/court?court=tennis-court&unit=tennis-a">
                Ask availability
              </Link>
            </Button>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courts.map((court, index) => (
            <ScrollReveal
              key={court.title}
              delay={index * 0.05}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <Card className="group overflow-hidden py-0">
                <Link href={`/courts/${court.slug}`} className="block">
                  <div className="relative aspect-[4/5] bg-muted">
                    <Image
                      src={court.image}
                      alt={court.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10" />
                    <div className="absolute inset-0 flex flex-col justify-between p-5 text-white sm:p-6">
                      <div>
                        <Badge variant="secondary">{court.category}</Badge>
                        <h3 className="mt-4 max-w-xs text-2xl font-semibold text-balance">
                          {court.title}
                        </h3>
                      </div>

                      <div>
                        <div className="grid gap-2 text-sm text-white/82">
                          <span className="inline-flex items-center gap-2">
                            <Clock3 className="size-4" aria-hidden="true" />
                            {court.schedule}
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <Users className="size-4" aria-hidden="true" />
                            {court.capacity}
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <MapPin className="size-4" aria-hidden="true" />
                            {court.priceRange}
                          </span>
                        </div>

                        <span className="mt-5 inline-flex size-11 items-center justify-center rounded-full bg-background text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                          <ArrowRight className="size-5" aria-hidden="true" />
                        </span>
                      </div>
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

function CourtAccess() {
  return (
    <section id="access" className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">Court access</p>
          </ScrollReveal>
          <ScrollReveal delay={0.05} direction="left">
            <h2 className="mt-5 max-w-2xl text-3xl font-normal text-balance sm:text-5xl">
              Spaces built for{" "}
              <span className="font-semibold">repeat play.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1} direction="left">
            <p className="mt-6 max-w-lg leading-7 text-pretty text-muted-foreground">
              Book once, return often, and connect every court session with the
              clubs, trainer support, and routines that keep players moving.
            </p>
          </ScrollReveal>
        </div>

        <div>
          {accessNotes.map((note, index) => (
            <ScrollReveal
              key={note.title}
              delay={index * 0.06}
              direction="right"
            >
              <Link
                href={
                  index === 1 ? "/clubs" : index === 2 ? "/about" : "/price"
                }
                className="group grid gap-5 border-b border-border py-7 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-center"
              >
                <div className="max-w-2xl">
                  <h3 className="text-2xl font-medium text-balance">
                    {note.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
                    {note.description}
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

function CourtsCta() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Card className="relative min-h-[420px] overflow-hidden py-0">
          <Image
            src="/courts/basketball-hall.webp"
            alt="Indoor sport center court ready for booking"
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/82 to-background/25" />
          <div className="relative z-10 flex min-h-[420px] items-center p-6 sm:p-10 lg:p-12">
            <div className="max-w-xl">
              <ScrollReveal direction="left">
                <p className="text-lg font-medium text-primary">
                  Ready to book?
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.05} direction="left">
                <h2 className="mt-5 text-3xl font-normal text-balance sm:text-5xl">
                  Reserve a court or choose{" "}
                  <span className="font-semibold">member access.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1} direction="left">
                <p className="mt-4 max-w-md leading-7 text-muted-foreground">
                  Start with a single booking, then move into weekly access,
                  club nights, or trainer-supported routines.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.15} direction="left">
                <Button asChild size="lg" className="mt-8">
                  <Link href="/price">
                    View Membership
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

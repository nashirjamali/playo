import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

import { AboutUsValues, type AboutValue } from "@/components/about-us-values"
import { BrandMarquee, type BrandLogo } from "@/components/brand-marquee"
import { GallerySlider, type GalleryImage } from "@/components/gallery-slider"
import { GymTrainerSection } from "@/components/gym-trainer-section"
import { HeroCourtSlider } from "@/components/hero-court-slider"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import {
  TestimonialsSlider,
  type Testimonial,
} from "@/components/testimonials-slider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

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
  { label: "Gym & Trainer", href: "#gym-trainer" },
  { label: "Programs", href: "#programs" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
]

const brandLogos: BrandLogo[] = [
  {
    name: "Logoipsum",
    src: "/brands/brand-1.webp",
    width: 400,
    height: 74,
  },
  {
    name: "Lapsum",
    src: "/brands/brand-2.webp",
    width: 400,
    height: 67,
  },
  {
    name: "Logoipsum Sun",
    src: "/brands/brand-3.webp",
    width: 400,
    height: 74,
  },
  {
    name: "Logoipsum Line",
    src: "/brands/brand-4.webp",
    width: 400,
    height: 53,
  },
  {
    name: "Logoipsum Bloom",
    src: "/brands/brand-5.webp",
    width: 400,
    height: 73,
  },
]

const heroCourts = [
  {
    title: "Tennis Court",
    category: "Tennis",
    priceRange: "$24 - $40/hr",
    image: "/courts/tennis-court.webp",
  },
  {
    title: "Futsal Arena",
    category: "Futsal",
    priceRange: "$38 - $55/hr",
    image: "/courts/futsal-arena.webp",
  },
  {
    title: "Basketball Hall",
    category: "Basketball",
    priceRange: "$32 - $48/hr",
    image: "/courts/basketball-hall.webp",
  },
  {
    title: "Badminton Court",
    category: "Badminton",
    priceRange: "$18 - $30/hr",
    image: "/courts/badminton-court.webp",
  },
  {
    title: "Volleyball Court",
    category: "Volleyball",
    priceRange: "$28 - $45/hr",
    image: "/courts/volleyball-court.webp",
  },
  {
    title: "Fitness Studio",
    category: "Training",
    priceRange: "$20 - $36/hr",
    image: "/courts/fitness-studio.webp",
  },
]

const clubCards = [
  {
    title: "Riverside Tennis Club",
    href: "/clubs/riverside-tennis-club",
    tags: ["Tennis", "Weekly Ladder"],
    image: "/courts/tennis-court.webp",
  },
  {
    title: "Metro Futsal Collective",
    href: "/clubs/metro-futsal-collective",
    tags: ["Futsal", "5v5 Nights"],
    image: "/courts/futsal-arena.webp",
  },
  {
    title: "Hoop Society Club",
    href: "/clubs/hoop-society-club",
    tags: ["Basketball", "Open Run"],
    image: "/courts/basketball-hall.webp",
  },
]

const aboutValues: AboutValue[] = [
  {
    title: "Court Rentals",
    detail:
      "Reserve tennis, futsal, basketball, badminton, and volleyball courts with clear time slots.",
    image: "/courts/tennis-court.webp",
  },
  {
    title: "Find Your Club",
    detail:
      "Join weekly ladders, open runs, social matches, and clubs that fit your sport level.",
    image: "/courts/futsal-arena.webp",
  },
  {
    title: "Gym Facilities",
    detail:
      "Use strength zones, cardio equipment, mobility areas, lockers, and recovery-friendly spaces.",
    image: "/courts/fitness-studio.webp",
  },
  {
    title: "Private Trainer",
    detail:
      "Book personal coaching for strength, movement, sport skills, and structured progress plans.",
    image: "/courts/badminton-court.webp",
  },
  {
    title: "Events & Leagues",
    detail:
      "Host tournaments, corporate games, club nights, and community competitions with support.",
    image: "/courts/basketball-hall.webp",
  },
  {
    title: "Wellness Support",
    detail:
      "Balance training, recovery, and community habits so members keep moving consistently.",
    image: "/courts/volleyball-court.webp",
  },
]

const eventLeagueOptions = [
  {
    title: "Friday Social Match",
    category: "Open Play",
    schedule: "Every Friday",
    description:
      "Rotating games, open partner matching, and relaxed post-match hangouts for members.",
    image: "/courts/tennis-court.webp",
    imageAlt: "Tennis court ready for a social match event",
  },
  {
    title: "Seasonal Court League",
    category: "League",
    schedule: "8-week season",
    description:
      "Structured standings, weekly fixtures, and fair level matching across court sports.",
    image: "/courts/futsal-arena.webp",
    imageAlt: "Futsal court prepared for a seasonal league match",
  },
  {
    title: "Corporate Cup",
    category: "Company Event",
    schedule: "Custom date",
    description:
      "Team-building tournament package with court booking, scoring desk, and event support.",
    image: "/courts/basketball-hall.webp",
    imageAlt: "Indoor basketball hall for a corporate cup event",
  },
  {
    title: "Junior Academy League",
    category: "Youth League",
    schedule: "Weekend program",
    description:
      "Friendly competitive play for young athletes building skill, confidence, and rhythm.",
    image: "/courts/badminton-court.webp",
    imageAlt: "Badminton court for junior academy league sessions",
  },
  {
    title: "Weekend Tournament",
    category: "Tournament",
    schedule: "Monthly",
    description:
      "One-day brackets for tennis, futsal, badminton, and basketball communities.",
    image: "/courts/volleyball-court.webp",
    imageAlt: "Volleyball court for monthly weekend tournament play",
  },
  {
    title: "Club Scrimmage Night",
    category: "Club Match",
    schedule: "By request",
    description:
      "Reserved match windows for clubs that need reliable courts and organized opponents.",
    image: "/courts/futsal-arena.webp",
    imageAlt: "Futsal arena used for club scrimmage night",
  },
]

const testimonials: Testimonial[] = [
  {
    quote:
      "Booking courts finally feels simple. Our office league can see slots, reserve the same night, and keep everyone in one group.",
    name: "Nadia Prameswari",
    role: "Community Organizer",
  },
  {
    quote:
      "The coaches helped my son move from casual play into proper training without losing the fun part of sport.",
    name: "Rio Aditya",
    role: "Member Parent",
  },
  {
    quote:
      "Great facilities, clean changing rooms, and the staff actually understands event flow for tournaments.",
    name: "Maya Santoso",
    role: "HR Manager",
  },
  {
    quote:
      "The Friday matches helped me find a regular group without awkward scheduling or chasing people in chats.",
    name: "Jason Kim",
    role: "Tennis Member",
  },
  {
    quote:
      "I booked a private trainer and court practice in one flow. The whole routine finally feels structured.",
    name: "Linda Garcia",
    role: "Gym Member",
  },
  {
    quote:
      "Our futsal club uses the league nights every month. The courts, fixtures, and staff support are reliable.",
    name: "Arman Putra",
    role: "Club Captain",
  },
]

const plans = [
  {
    name: "Drop-In",
    price: "$19",
    badge: "Flexible",
    description: "For casual players who book only when the match is on.",
    features: [
      "Off-peak court access",
      "Community match finder",
      "Locker room access",
      "10% coaching discount",
    ],
    cta: "Reserve Slot",
  },
  {
    name: "Club",
    price: "$59",
    badge: "Most Popular",
    description: "For active players who need weekly play and priority slots.",
    features: [
      "Anytime court booking",
      "Priority weekend slots",
      "2 group classes monthly",
      "League registration included",
    ],
    cta: "Choose Club",
  },
  {
    name: "Elite",
    price: "$99",
    badge: "Performance",
    description: "For teams, competitors, and families who train often.",
    features: [
      "Unlimited court access",
      "Monthly 1-on-1 coaching",
      "Tournament entry credit",
      "Progress report sessions",
    ],
    cta: "Upgrade Access",
  },
]

const gallery: GalleryImage[] = [
  {
    alt: "Basketball player on a sport center court",
    src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&crop=entropy&w=900&h=1200&q=85",
  },
  {
    alt: "Football players competing on a sport field",
    src: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&crop=entropy&w=900&h=1200&q=85",
  },
  {
    alt: "Tennis court moment during community play",
    src: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&crop=entropy&w=900&h=1200&q=85",
  },
  {
    alt: "Gym strength area with weights and equipment",
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&crop=entropy&w=900&h=1200&q=85",
  },
  {
    alt: "Athlete training in a sport conditioning session",
    src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&crop=entropy&w=900&h=1200&q=85",
  },
  {
    alt: "Tennis training session on an outdoor court",
    src: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&crop=entropy&w=900&h=1200&q=85",
  },
]

const journal = [
  {
    title: "How to Plan a Weekly Court Routine",
    date: "May 14, 2026",
    image: "/courts/tennis-court.webp",
    imageAlt: "Tennis court used for weekly sport center routines",
    summary:
      "A simple rhythm for balancing friendly matches, focused drills, and recovery time.",
  },
  {
    title: "Building a Stronger Club Community",
    date: "Apr 28, 2026",
    image: "/courts/futsal-arena.webp",
    imageAlt: "Futsal arena for sport center club community games",
    summary:
      "What keeps players coming back: consistency, level matching, and a welcoming court culture.",
  },
  {
    title: "What to Prepare Before a Tournament",
    date: "Mar 22, 2026",
    image: "/courts/basketball-hall.webp",
    imageAlt: "Basketball hall prepared for a sport center tournament",
    summary:
      "Checklist for court operations, scorekeeping, player flow, and sponsor moments.",
  },
]

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <HeroSection />
      <PartnerStrip />
      <ClubSection />
      <AboutUsSection />
      <GymTrainerSection />
      <EventsSection />
      <TestimonialsSection />
      <MembershipSection />
      <GallerySection />
      <JournalSection />
      <CtaSection />
      <SiteFooter />
    </main>
  )
}

function HeroSection() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=1800&q=85"
        alt="A player serving on a bright sport center court"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/38 to-black/18" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/38 via-transparent to-black/30" />
      <div className="absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-black/48 to-transparent" />
      <SiteHeader navItems={navItems} menuItems={menuItems} />
      <div className="mx-auto w-full max-w-7xl px-4 pt-36 pb-10 sm:px-6 sm:pt-40 lg:px-8 lg:pt-48">
        <div className="w-full min-w-0">
          <div className="max-w-4xl sm:-ml-6 lg:-ml-8">
            <ScrollReveal amount={0.05} direction="left" className="mb-5">
              <Badge variant="secondary">
                Sport center for courts, leagues, and community
              </Badge>
            </ScrollReveal>
            <ScrollReveal amount={0.05} delay={0.05} direction="left">
              <h1 className="text-4xl font-normal tracking-normal text-balance text-white sm:text-7xl lg:text-7xl">
                <span className="block">Book Courts.</span>
                <span className="block font-semibold">Build Community.</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal amount={0.05} delay={0.1} direction="left">
              <p className="mt-5 w-full max-w-2xl text-base leading-7 text-pretty text-white/85 sm:text-lg">
                Reserve premium courts, join friendly leagues, and keep every
                match-day moment moving from one sport center hub.
              </p>
            </ScrollReveal>
            <ScrollReveal
              amount={0.05}
              delay={0.15}
              direction="left"
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button asChild size="lg">
                <Link href="/courts">Reserve a Court</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="#events">
                  View Events
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </ScrollReveal>
          </div>
          <ScrollReveal amount={0.05} delay={0.08} direction="right">
            <HeroCourtSlider courts={heroCourts} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function PartnerStrip() {
  return (
    <section className="border-y border-border bg-muted/40">
      <div className="w-full py-3 sm:py-4">
        <ScrollReveal amount={0.35} direction="right">
          <BrandMarquee logos={brandLogos} />
        </ScrollReveal>
      </div>
    </section>
  )
}

function ClubSection() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">Open Play</p>
            <h2 className="mt-5 max-w-4xl text-3xl font-normal tracking-normal text-balance sm:text-5xl">
              Find the{" "}
              <span className="font-semibold">
                sessions, sports, and communities
              </span>{" "}
              playing here.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08} direction="right">
            <Button asChild size="lg">
              <Link href="/clubs">Explore sessions</Link>
            </Button>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {clubCards.map((card, index) => (
            <ScrollReveal
              key={card.title}
              delay={index * 0.06}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <article className="group overflow-hidden rounded-[min(var(--radius-4xl),24px)] bg-card shadow-sm ring-1 ring-foreground/5">
                <Link
                  href={card.href}
                  className="relative block aspect-[1.15/1] overflow-hidden"
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/25" />
                  <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7">
                    <h3 className="max-w-sm text-2xl font-semibold text-balance text-white sm:text-3xl">
                      {card.title}
                    </h3>
                    <div className="flex items-end justify-between gap-4">
                      <div className="flex max-w-[13rem] flex-wrap gap-2">
                        {card.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex h-5 items-center rounded-2xl bg-background/75 px-2 text-xs font-medium text-foreground backdrop-blur"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-foreground transition-colors group-hover:bg-background/90">
                        <ArrowRight className="size-5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutUsSection() {
  return (
    <section id="about-us" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl text-center">
        <ScrollReveal direction="right">
          <p className="text-lg font-medium text-primary">About Us</p>
        </ScrollReveal>
        <ScrollReveal delay={0.05} direction="right">
          <h2 className="mx-auto mt-5 max-w-4xl text-3xl font-normal text-balance sm:text-5xl">
            The ultimate destination for{" "}
            <span className="font-semibold">courts, clubs, and fitness.</span>
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1} direction="right">
          <p className="mx-auto mt-6 max-w-3xl leading-7 text-pretty text-muted-foreground">
            We are more than a sport center. We help players rent facilities,
            find the right club, train in the gym, and work with private
            trainers in one connected community.
          </p>
        </ScrollReveal>

        <AboutUsValues values={aboutValues} />

        <ScrollReveal
          delay={0.12}
          direction="left"
          className="mt-8 flex justify-center"
        >
          <Button asChild size="lg">
            <Link href="#gym-trainer">Explore facilities</Link>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}

function EventsSection() {
  return (
    <section id="events" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <ScrollReveal direction="left" className="max-w-4xl">
            <p className="text-lg font-medium text-primary">Events & leagues</p>
            <h2 className="mt-4 text-3xl font-normal tracking-normal text-balance sm:text-5xl">
              Choose the <span className="font-semibold">match format</span>{" "}
              that fits your community.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08} direction="right">
            <Button asChild size="lg">
              <Link href="#contact">Plan Event</Link>
            </Button>
          </ScrollReveal>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {eventLeagueOptions.map((option, index) => {
            return (
              <ScrollReveal
                key={option.title}
                delay={index * 0.05}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <Card className="py-0">
                  <Link
                    href="#contact"
                    className="group relative block min-h-[390px] overflow-hidden"
                  >
                    <Image
                      src={option.image}
                      alt={option.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
                    <div className="relative z-10 flex min-h-[inherit] flex-col justify-between p-5 text-white sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary">{option.category}</Badge>
                          <Badge variant="secondary">{option.schedule}</Badge>
                        </div>
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                          <ArrowRight className="size-5" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="max-w-sm">
                        <h3 className="text-xl font-semibold text-balance">
                          {option.title}
                        </h3>
                      </div>
                    </div>
                  </Link>
                </Card>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="max-w-xl">
            <ScrollReveal direction="left">
              <p className="text-lg font-medium text-primary">
                Players feedback
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.05} direction="left">
              <h2 className="mt-4 text-3xl font-normal tracking-normal text-balance sm:text-5xl">
                <span className="font-semibold">Players</span> feedback from the
                community.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1} direction="left">
              <p className="mt-6 leading-7 text-pretty text-secondary-foreground/75">
                Members use the courts, leagues, gym, and private trainer
                sessions to stay active, meet the right people, and keep their
                sport routine moving.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08} direction="right">
            <TestimonialsSlider testimonials={testimonials} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function MembershipSection() {
  return (
    <section id="membership" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Choose your court access"
          title={
            <>
              Membership plans for{" "}
              <span className="font-semibold">
                every kind of player and community.
              </span>
            </>
          }
          description="Mirror ArcClub's membership flow with sport center plans that cover casual booking, weekly play, and performance training."
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <ScrollReveal
              key={plan.name}
              delay={index * 0.06}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <Card
                className={
                  plan.name === "Club"
                    ? "border-primary/40 ring-primary/30"
                    : undefined
                }
              >
                <CardHeader>
                  <Badge
                    variant={plan.name === "Club" ? "default" : "secondary"}
                    className="mb-2"
                  >
                    {plan.badge}
                  </Badge>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-medium">{plan.price}</span>
                    <span className="pb-1 text-muted-foreground">/month</span>
                  </div>
                  <Separator className="my-6" />
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm">
                        <Check
                          className="mt-0.5 size-4 text-primary"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    asChild
                    size="lg"
                    className="w-full"
                    variant={plan.name === "Club" ? "default" : "secondary"}
                  >
                    <Link href="#contact">
                      {plan.cta}
                      <ArrowRight data-icon="inline-end" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function GallerySection() {
  return (
    <section id="gallery" className="bg-muted/40 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Moments on the court"
          title={
            <>
              A visual system for{" "}
              <span className="font-semibold">
                matches, training, and community days.
              </span>
            </>
          }
          description="Use flexible media cards to highlight court energy without leaving the shadcn component language."
        />
        <ScrollReveal delay={0.08} direction="right">
          <GallerySlider images={gallery} />
        </ScrollReveal>
      </div>
    </section>
  )
}

function JournalSection() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Behind the game"
          title={
            <>
              Stories and guides for{" "}
              <span className="font-semibold">
                running better sport communities.
              </span>
            </>
          }
          description="Promote helpful content around bookings, training, member culture, and event operations."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {journal.map((post, index) => (
            <ScrollReveal
              key={post.title}
              delay={index * 0.06}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <Card className="group py-0">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardDescription>{post.date}</CardDescription>
                  <CardTitle>{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-6 text-muted-foreground">
                    {post.summary}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="ghost">
                    <Link href="#">
                      Read Article
                      <ArrowRight data-icon="inline-end" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function CtaSection() {
  return (
    <section id="contact" className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Card className="relative min-h-[520px] overflow-hidden py-0">
          <Image
            src="https://images.unsplash.com/photo-1723980839949-184c5d2f45ba?auto=format&fit=crop&w=1800&q=85"
            alt="Tennis rackets on a sport center court"
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
          <div className="relative z-10 flex min-h-[520px] items-center p-6 sm:p-10 lg:p-12">
            <div className="max-w-xl">
              <ScrollReveal direction="left">
                <p className="text-lg font-medium text-primary">
                  Ready when you are
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.05} direction="left">
                <h2 className="mt-5 text-3xl font-normal text-balance sm:text-5xl">
                  <span className="font-semibold">Book your court,</span> find
                  your club, and start training today.
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1} direction="left">
                <p className="mt-4 max-w-md leading-7 text-pretty text-muted-foreground">
                  Reserve facilities, join community play, or schedule private
                  trainer support in one sport center experience.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.15} direction="left">
                <Button asChild size="lg" className="mt-8">
                  <Link href="/price">
                    Join Us Now
                    <span className="flex size-6 items-center justify-center rounded-full bg-foreground text-background">
                      <ArrowRight className="size-4" />
                    </span>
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

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string
  title: ReactNode
  description: string
  align?: "center" | "left"
}) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-2xl text-left"
      }
    >
      <ScrollReveal direction="left">
        <p className="text-lg font-medium text-primary">{eyebrow}</p>
      </ScrollReveal>
      <ScrollReveal delay={0.05} direction="left">
        <h2 className="mt-4 text-3xl font-normal text-balance sm:text-5xl">
          {title}
        </h2>
      </ScrollReveal>
      <ScrollReveal delay={0.1} direction="right">
        <p className="mt-4 leading-7 text-pretty text-muted-foreground">
          {description}
        </p>
      </ScrollReveal>
    </div>
  )
}

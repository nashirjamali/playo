import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { AboutFacilitiesSection } from "@/components/about-facilities-section"
import { AboutPurposeSection } from "@/components/about-purpose-section"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "About PlayO - Courts, Clubs & Fitness",
  description:
    "Learn how PlayO helps players book courts, find clubs, train in the gym, and join community leagues.",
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
  { label: "Our Story", href: "#story" },
  { label: "Facilities", href: "#facilities" },
  { label: "Team", href: "#team" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "/#contact" },
]

const team = [
  {
    name: "Chloe Martinez",
    role: "Strength & Conditioning Lead",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Nadia Prameswari",
    role: "Club Community Manager",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Rio Aditya",
    role: "Court Operations Lead",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Maya Santoso",
    role: "Private Trainer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
  },
]

const stats = [
  { value: "50K+", label: "Bookings handled since launch" },
  { value: "24", label: "Active sport clubs hosted" },
  { value: "12", label: "Certified coaches and trainers" },
  { value: "96%", label: "Member satisfaction rate" },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <AboutHero />
      <StorySection />
      <AboutPurposeSection />
      <AboutFacilitiesSection />
      <TeamSection />
      <ImpactSection />
      <AboutCtaSection />
      <SiteFooter />
    </main>
  )
}

function AboutHero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <Image
        src="/courts/basketball-hall.webp"
        alt="Sport center indoor court with active play"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/40 to-black/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/65 via-transparent to-black/35" />
      <SiteHeader navItems={navItems} menuItems={menuItems} />

      <div className="mx-auto flex min-h-screen max-w-7xl items-end px-4 pt-36 pb-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <ScrollReveal amount={0.05} direction="left">
            <p className="text-lg font-medium text-primary">About PlayO</p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.05} direction="left">
            <h1 className="mt-5 text-4xl font-normal text-balance text-white sm:text-7xl">
              A home for <span className="font-semibold">courts, clubs,</span>{" "}
              and everyday athletes.
            </h1>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.1} direction="left">
            <p className="mt-6 max-w-2xl text-base leading-7 text-pretty text-white/82 sm:text-lg">
              We help players reserve better facilities, find the right
              community, and build a training rhythm that fits real life.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function StorySection() {
  return (
    <section id="story" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
        <ScrollReveal direction="left">
          <div className="relative aspect-[1.16/1] overflow-hidden rounded-[min(var(--radius-4xl),28px)] bg-muted">
            <Image
              src="/courts/tennis-court.webp"
              alt="Outdoor court used by the PlayO community"
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover"
            />
          </div>
        </ScrollReveal>

        <div className="max-w-2xl">
          <ScrollReveal direction="right">
            <p className="text-lg font-medium text-primary">Our story</p>
          </ScrollReveal>
          <ScrollReveal delay={0.05} direction="right">
            <h2 className="mt-5 text-3xl font-normal text-balance sm:text-5xl">
              From local court bookings to a{" "}
              <span className="font-semibold">connected sport community.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1} direction="right">
            <p className="mt-6 leading-7 text-pretty text-muted-foreground">
              PlayO began with a simple problem: players needed reliable
              courts, clear schedules, and people to play with. What started as
              a local facility quickly grew into a community built around
              movement, friendly competition, and better everyday routines.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.15} direction="right">
            <p className="mt-6 leading-7 text-pretty text-muted-foreground">
              Today, our facilities support court rentals, club nights, private
              trainers, fitness routines, leagues, and community events under
              one connected sport center experience.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function TeamSection() {
  return (
    <section id="team" className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal direction="up">
            <p className="text-lg font-medium text-primary">
              People behind play
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.05} direction="up">
            <h2 className="mt-5 text-3xl font-normal text-balance sm:text-5xl">
              Meet the team that keeps{" "}
              <span className="font-semibold">members moving.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1} direction="up">
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-pretty text-muted-foreground">
              Coaches, community leads, and court operators working together so
              every visit feels easy, focused, and welcoming.
            </p>
          </ScrollReveal>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {team.map((person, index) => (
            <ScrollReveal
              key={person.name}
              delay={index * 0.06}
              direction="up"
              className={index % 2 === 1 ? "lg:mt-14" : undefined}
            >
              <Card size="sm" className="group gap-0 bg-background py-2">
                <div className="relative mx-2 aspect-[1/1] overflow-hidden rounded-[min(var(--radius-3xl),18px)] bg-muted">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <CardHeader className="px-3 pt-3 pb-4">
                  <CardTitle>{person.name}</CardTitle>
                  <CardDescription>{person.role}</CardDescription>
                </CardHeader>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ImpactSection() {
  return (
    <section id="impact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal direction="up">
            <h2 className="text-3xl font-normal text-balance sm:text-5xl">
              Proven <span className="font-semibold">track record.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08} direction="up">
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-pretty text-muted-foreground">
              From first-time bookings to packed leagues, our history reflects
              consistent effort, trusted facilities, and a community that keeps
              showing up.
            </p>
          </ScrollReveal>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.06} direction="up">
              <Card className="relative min-h-36 justify-center overflow-hidden bg-secondary py-0 text-center">
                <div className="pointer-events-none absolute -top-20 -left-16 size-40 rounded-full border-[8px] border-background/80" />
                <div className="pointer-events-none absolute -right-16 -bottom-20 size-44 rounded-full border-[8px] border-background/80" />
                <CardHeader className="relative z-10 px-4 py-8">
                  <CardTitle className="text-4xl font-semibold sm:text-5xl">
                    {stat.value}
                  </CardTitle>
                  <CardDescription>{stat.label}</CardDescription>
                </CardHeader>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function AboutCtaSection() {
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Card className="relative min-h-[460px] overflow-hidden py-0">
          <Image
            src="/courts/volleyball-court.webp"
            alt="Sport center court ready for community play"
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/25" />
          <div className="relative z-10 flex min-h-[460px] items-center p-6 sm:p-10 lg:p-12">
            <div className="max-w-xl">
              <ScrollReveal direction="left">
                <p className="text-lg font-medium text-primary">
                  Ready to move?
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.05} direction="left">
                <h2 className="mt-5 text-3xl font-normal text-balance sm:text-5xl">
                  <span className="font-semibold">Reserve your court</span> and
                  find your next group.
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1} direction="left">
                <p className="mt-4 max-w-md leading-7 text-muted-foreground">
                  Start with a booking, join a club night, or talk to us about
                  memberships, events, and private trainer support.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.15} direction="left">
                <Button asChild size="lg" className="mt-8">
                  <Link href="/#contact">
                    Let&apos;s Talk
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

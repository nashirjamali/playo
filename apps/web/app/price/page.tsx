import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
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

export const metadata: Metadata = {
  title: "Membership Pricing - PlayO",
  description:
    "Choose a PlayO membership plan for court access, club events, coaching, gym facilities, and competitive play.",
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
  { label: "Plans", href: "#plans" },
  { label: "Compare", href: "#compare" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "/#contact" },
]

const plans = [
  {
    slug: "baseline",
    name: "Baseline",
    price: "$29",
    caption: "Starter",
    description:
      "For casual players who want simple court access and a way into the community.",
    features: [
      "Court Access (Off-Peak)",
      "Weekend Play",
      "Social Events",
      "10% off coaching sessions",
    ],
    cta: "Join Now",
  },
  {
    slug: "match-point",
    name: "Match Point",
    price: "$59",
    caption: "Most Popular",
    description:
      "For regular players who want priority booking, group sessions, and league entry.",
    features: [
      "Anytime Court Access",
      "Priority Booking",
      "2 Group Sessions",
      "Tournament Entry",
    ],
    cta: "Choose Plan",
    featured: true,
  },
  {
    slug: "grand-slam",
    name: "Grand Slam",
    price: "$99",
    caption: "Elite",
    description:
      "For competitive players, families, and teams who train often and want full support.",
    features: [
      "Unlimited Court Access",
      "Monthly 1-on-1 coaching",
      "VIP Club Events",
      "Player Progress Reports",
    ],
    cta: "Upgrade to Elite",
  },
]

const comparisonRows = [
  {
    feature: "Monthly Price",
    starter: "$29/month",
    professional: "$59/month",
    enterprise: "$99/month",
  },
  {
    feature: "Court Access",
    starter: "Off-Peak (Weekdays)",
    professional: "Anytime (Weekday)",
    enterprise: "Unlimited - no time limit",
  },
  {
    feature: "Weekend Play",
    starter: true,
    professional: true,
    enterprise: true,
  },
  {
    feature: "Priority Booking",
    starter: true,
    professional: true,
    enterprise: true,
  },
  {
    feature: "Group Sessions",
    starter: null,
    professional: "Book courts 5 days ahead",
    enterprise: "Book early for VIP priority.",
  },
  {
    feature: "Tournaments Entry",
    starter: null,
    professional: "2 free sessions/month",
    enterprise: "4 sessions + 1 private/month",
  },
  {
    feature: "Social Events Access",
    starter: null,
    professional: "Free entry to club tourneys",
    enterprise: "VIP access to tournaments",
  },
  {
    feature: "Player Progress Reports",
    starter: "Community events",
    professional: "Member thanks events",
    enterprise: "Networking events",
  },
  {
    feature: "VIP Club Perks",
    starter: null,
    professional: null,
    enterprise: true,
  },
  {
    feature: "Priority Support",
    starter: null,
    professional: null,
    enterprise: true,
  },
  {
    feature: "Best For",
    starter: "Casual players",
    professional: "Regular players",
    enterprise: "Competitive",
  },
]

const faqs = [
  {
    question: "Can I upgrade my plan later?",
    answer:
      "Yes. Members can move from Baseline to Match Point or Grand Slam whenever their play routine grows.",
  },
  {
    question: "Do memberships include gym access?",
    answer:
      "Gym access is included for Match Point and Grand Slam members, with coaching discounts available for Baseline.",
  },
  {
    question: "Can teams or families join together?",
    answer:
      "Yes. Grand Slam is built for frequent players, small teams, and family routines that need more access.",
  },
]

export default function PricePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <PricingHero />
      <PricingPlans />
      <PlanComparison />
      <PricingFaq />
      <PricingCta />
      <SiteFooter />
    </main>
  )
}

function PricingHero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <Image
        src="/courts/tennis-court.webp"
        alt="Sport center court prepared for membership play"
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
              Choose Your Court Access
            </p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.05} direction="left">
            <h1 className="mt-5 text-4xl font-normal text-balance text-white sm:text-7xl">
              A membership plan for{" "}
              <span className="font-semibold">every player.</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.1} direction="left">
            <p className="mt-6 max-w-2xl text-base leading-7 text-pretty text-white/82 sm:text-lg">
              Choose the level that fits your goals, then upgrade anytime as
              your court time, coaching, and community routine grows.
            </p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.15} direction="left">
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="#plans">
                  Take Membership
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="#compare">Compare Plans</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function PricingPlans() {
  return (
    <section id="plans" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal direction="up">
            <h2 className="text-3xl font-normal text-balance sm:text-5xl">
              Choose your <span className="font-semibold">court access.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08} direction="up">
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-pretty text-muted-foreground">
              PlayO offers tailored membership options to meet your play
              routine. Find the level that fits your goals, then upgrade anytime
              as you grow.
            </p>
          </ScrollReveal>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-4 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <ScrollReveal key={plan.name} delay={index * 0.06} direction="up">
              <Card className="relative min-h-[470px] justify-between overflow-hidden bg-secondary py-0">
                <div className="pointer-events-none absolute -top-28 -left-24 size-56 rounded-full border-[8px] border-background/80" />
                <div className="pointer-events-none absolute -right-24 -bottom-28 size-64 rounded-full border-[8px] border-background/80" />

                <CardHeader className="relative z-10 px-6 pt-7">
                  <div className="flex min-h-8 items-start justify-between gap-4">
                    <CardTitle>{plan.name}</CardTitle>
                    {plan.featured ? <Badge>{plan.caption}</Badge> : null}
                  </div>
                  <CardDescription className="sr-only">
                    {plan.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative z-10 px-6">
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-semibold">{plan.price}</span>
                    <span className="pb-1 text-lg font-medium text-muted-foreground">
                      /month
                    </span>
                  </div>

                  <ul className="mt-10 flex flex-col items-start gap-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="inline-flex items-center gap-2 rounded-2xl bg-background px-3 py-1.5 text-sm text-muted-foreground"
                      >
                        <span className="size-1.5 rounded-full bg-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="relative z-10 px-6 pb-7">
                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-foreground text-background hover:bg-foreground/90"
                  >
                    <Link href={`/checkout/membership?plan=${plan.slug}`}>
                      {plan.cta}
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

function PlanComparison() {
  return (
    <section id="compare" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal delay={0.1} direction="up">
          <div className="overflow-x-auto">
            <table className="mx-auto w-full max-w-6xl min-w-[980px] border-separate border-spacing-0 text-sm">
              <thead>
                <tr>
                  <th className="w-[28%] px-6 py-7 text-left text-xl font-semibold">
                    Feature
                  </th>
                  <th className="w-[24%] px-6 py-7 text-center text-xl font-semibold">
                    Starter
                  </th>
                  <th className="w-[24%] bg-secondary px-6 py-7 text-center text-xl font-semibold">
                    Professional
                  </th>
                  <th className="w-[24%] px-6 py-7 text-center text-xl font-semibold">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-4 text-base font-medium">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-center text-base text-muted-foreground">
                      <ComparisonCell value={row.starter} />
                    </td>
                    <td className="bg-secondary px-6 py-4 text-center text-base text-muted-foreground">
                      <ComparisonCell value={row.professional} />
                    </td>
                    <td className="px-6 py-4 text-center text-base text-muted-foreground">
                      <ComparisonCell value={row.enterprise} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

function ComparisonCell({ value }: { value: boolean | string | null }) {
  if (value === true) {
    return (
      <span className="inline-flex size-5 items-center justify-center rounded-full bg-foreground text-background">
        <Check className="size-3" aria-hidden="true" />
      </span>
    )
  }

  if (value === null) {
    return <span className="text-foreground">-</span>
  }

  return <span>{value}</span>
}

function PricingFaq() {
  return (
    <section id="faq" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">Plan questions</p>
          </ScrollReveal>
          <ScrollReveal delay={0.05} direction="left">
            <h2 className="mt-5 text-3xl font-normal text-balance sm:text-5xl">
              Simple answers before{" "}
              <span className="font-semibold">you join.</span>
            </h2>
          </ScrollReveal>
        </div>

        <div>
          <Accordion type="single" collapsible defaultValue="faq-0">
            {faqs.map((faq, index) => (
              <ScrollReveal
                key={faq.question}
                delay={index * 0.06}
                direction="right"
              >
                <AccordionItem value={`faq-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              </ScrollReveal>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

function PricingCta() {
  return (
    <section className="px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Card className="relative min-h-[460px] overflow-hidden py-0">
          <Image
            src="/courts/volleyball-court.webp"
            alt="Sport center court ready for membership"
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/82 to-background/25" />
          <div className="relative z-10 flex min-h-[460px] items-center p-6 sm:p-10 lg:p-12">
            <div className="max-w-xl">
              <ScrollReveal direction="left">
                <p className="text-lg font-medium text-primary">
                  Ready to join?
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.05} direction="left">
                <h2 className="mt-5 text-3xl font-normal text-balance sm:text-5xl">
                  Start with the plan that{" "}
                  <span className="font-semibold">fits your court rhythm.</span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.1} direction="left">
                <p className="mt-4 max-w-md leading-7 text-muted-foreground">
                  Talk to our team about court access, coaching support, club
                  nights, and training routines.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.15} direction="left">
                <Button asChild size="lg" className="mt-8">
                  <Link href="/checkout/membership?plan=match-point">
                    Join Us Now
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

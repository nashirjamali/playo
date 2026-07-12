import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarClock,
  Check,
  CreditCard,
  Dumbbell,
  Sparkles,
  Trophy,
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
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Membership Checkout - PlayO",
  description:
    "Start a PlayO membership plan for courts, Open Play sessions, gym access, and coaching support.",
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
  { label: "Plans", href: "#plans" },
  { label: "Contact", href: "/#contact" },
]

const membershipPlans = [
  {
    slug: "baseline",
    name: "Baseline",
    price: "$29",
    caption: "Starter",
    description:
      "Simple access for casual court time, social events, and coaching discounts.",
    features: ["Off-peak courts", "Weekend play", "Social events"],
  },
  {
    slug: "match-point",
    name: "Match Point",
    price: "$59",
    caption: "Most Popular",
    description:
      "Priority booking, group sessions, Open Play access, and tournament entry.",
    features: ["Priority booking", "2 group sessions", "Tournament entry"],
    featured: true,
  },
  {
    slug: "grand-slam",
    name: "Grand Slam",
    price: "$99",
    caption: "Elite",
    description:
      "Full support for competitive players, families, and frequent training.",
    features: ["Unlimited courts", "1-on-1 coaching", "VIP events"],
  },
]

type MembershipCheckoutPageProps = {
  searchParams: Promise<{
    plan?: string
  }>
}

export default async function MembershipCheckoutPage({
  searchParams,
}: MembershipCheckoutPageProps) {
  const params = await searchParams
  const selectedPlan =
    membershipPlans.find((plan) => plan.slug === params.plan) ??
    membershipPlans[1]
  const bookingDetailHref = `/booking-detail?${new URLSearchParams({
    type: "membership",
    plan: selectedPlan.slug,
  })}`

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <MembershipHero plan={selectedPlan} />
      <section id="payment" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
          <div className="grid gap-6">
            <MembershipPlans selectedPlanSlug={selectedPlan.slug} />
            <MembershipOnboarding />
            <CheckoutForm
              actionHref={bookingDetailHref}
              confirmationText="I understand this membership renews monthly and can be adjusted by contacting PlayO."
              contactDescription="Membership access and billing receipts will be sent to this contact."
              ctaLabel="Start Membership"
              notesDescription="Share your preferred sport, schedule, or coaching goals."
              notesPlaceholder="Example: mostly tennis after office hours"
              title="Membership total"
              total={`${selectedPlan.price}/month`}
            />
          </div>

          <ScrollReveal direction="right">
            <MembershipSummary plan={selectedPlan} />
          </ScrollReveal>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}

function MembershipHero({ plan }: { plan: (typeof membershipPlans)[number] }) {
  return (
    <section className="relative isolate min-h-[74vh] overflow-hidden bg-neutral-950 text-white">
      <SiteHeader navItems={navItems} menuItems={menuItems} />
      <div className="mx-auto grid min-h-[74vh] max-w-7xl gap-10 px-4 pt-36 pb-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:px-8">
        <div className="pb-4">
          <ScrollReveal amount={0.05} direction="left">
            <p className="text-lg font-medium text-primary">
              Membership Checkout
            </p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.05} direction="left">
            <h1 className="mt-5 text-4xl font-normal text-balance sm:text-7xl">
              Start your <span className="font-semibold">{plan.name}</span>{" "}
              plan.
            </h1>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.1} direction="left">
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
              Choose a membership rhythm for courts, Open Play sessions, gym
              access, and coaching support.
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

        <ScrollReveal amount={0.05} delay={0.08} direction="right">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[min(var(--radius-4xl),24px)] bg-muted shadow-sm ring-1 ring-foreground/5">
            <Image
              src="/courts/fitness-studio.webp"
              alt="PlayO membership facilities"
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-transparent to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 text-white">
              <div>
                <Badge>{plan.caption}</Badge>
                <h2 className="mt-4 text-3xl font-semibold">{plan.price}</h2>
                <p className="text-sm text-white/75">monthly access</p>
              </div>
              <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

function MembershipPlans({ selectedPlanSlug }: { selectedPlanSlug: string }) {
  return (
    <ScrollReveal direction="left">
      <Card id="plans">
        <CardHeader>
          <CardTitle>Choose your plan</CardTitle>
          <CardDescription>
            Switch plan before paying. Each option keeps the membership checkout
            focused on recurring access.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 lg:grid-cols-3">
          {membershipPlans.map((plan) => {
            const isSelected = selectedPlanSlug === plan.slug

            return (
              <Link
                key={plan.slug}
                href={`/checkout/membership?plan=${plan.slug}`}
                className={cn(
                  "rounded-[min(var(--radius-3xl),20px)] border p-4 transition-colors",
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-border hover:bg-muted"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{plan.name}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {plan.caption}
                    </p>
                  </div>
                  <span className="text-xl font-medium">{plan.price}</span>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {plan.description}
                </p>
              </Link>
            )
          })}
        </CardContent>
      </Card>
    </ScrollReveal>
  )
}

function MembershipOnboarding() {
  const items = [
    {
      title: "Court access",
      description: "Reserve courts with clearer booking windows.",
      icon: CalendarClock,
    },
    {
      title: "Open Play routine",
      description: "Join hosted group sessions across multiple sports.",
      icon: Users,
    },
    {
      title: "Training support",
      description: "Pair play with gym access and private trainer options.",
      icon: Dumbbell,
    },
  ]

  return (
    <ScrollReveal delay={0.05} direction="left">
      <Card>
        <CardHeader>
          <CardTitle>Member onboarding</CardTitle>
          <CardDescription>
            Membership is about routine, not only one transaction.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          {items.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="grid gap-4 rounded-[min(var(--radius-3xl),20px)] bg-secondary p-4 sm:grid-cols-[auto_1fr] sm:items-start"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-background text-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-medium">{item.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </span>
                </span>
              </div>
            )
          })}
        </CardContent>
      </Card>
    </ScrollReveal>
  )
}

function MembershipSummary({
  plan,
}: {
  plan: (typeof membershipPlans)[number]
}) {
  return (
    <Card className="lg:sticky lg:top-6">
      <CardHeader>
        <div className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Trophy className="size-5" aria-hidden="true" />
        </div>
        <CardTitle>{plan.name} Membership</CardTitle>
        <CardDescription>{plan.description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="grid gap-3">
          {plan.features.map((feature) => (
            <div key={feature} className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <Check className="size-4" aria-hidden="true" />
              </span>
              <span className="font-medium">{feature}</span>
            </div>
          ))}
        </div>
        <Separator />
        <div className="grid gap-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Plan</span>
            <span className="font-medium">{plan.caption}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Billing</span>
            <span className="font-medium">Monthly</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-muted-foreground">Setup fee</span>
            <span className="font-medium">$0</span>
          </div>
        </div>
        <Separator />
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="mt-1 text-4xl font-medium">
              {plan.price}
              <span className="text-base text-muted-foreground">/month</span>
            </p>
          </div>
          <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <CreditCard className="size-5" aria-hidden="true" />
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

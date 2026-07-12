import type { Metadata } from "next"
import Link from "next/link"
import { CalendarDays, Dumbbell, Trophy, Users } from "lucide-react"

import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export const metadata: Metadata = {
  title: "Register - PlayO",
  description:
    "Create a PlayO account for court rental, Open Play sessions, and membership access.",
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
  { label: "Login", href: "/login" },
  { label: "Contact", href: "/#contact" },
]

const accountGoals = [
  {
    title: "Book courts",
    description: "Reserve slots faster.",
    icon: CalendarDays,
  },
  {
    title: "Join Open Play",
    description: "Find hosted sessions.",
    icon: Users,
  },
  {
    title: "Train better",
    description: "Access gym support.",
    icon: Dumbbell,
  },
]

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader navItems={navItems} menuItems={menuItems} tone="light" />

      <section className="mx-auto grid min-h-screen max-w-7xl gap-10 px-4 pt-32 pb-12 sm:px-6 lg:grid-cols-[1fr_28rem] lg:items-center lg:px-8">
        <div>
          <p className="text-lg font-medium text-primary">Create Account</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-normal text-balance sm:text-7xl">
            Start moving with <span className="font-semibold">PlayO.</span>
          </h1>
          <p className="mt-6 max-w-2xl leading-7 text-muted-foreground">
            Register once, then book courts, join Open Play, and manage your
            membership from one place.
          </p>
          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            {accountGoals.map((goal) => {
              const Icon = goal.icon

              return (
                <div
                  key={goal.title}
                  className="rounded-[min(var(--radius-3xl),20px)] bg-secondary p-4"
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-background text-foreground">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-medium">{goal.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {goal.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Trophy className="size-5" aria-hidden="true" />
            </div>
            <CardTitle>Register</CardTitle>
            <CardDescription>
              Create an account for bookings and membership access.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                First name
                <Input placeholder="First name" />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Last name
                <Input placeholder="Last name" />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-medium">
              Email address
              <Input type="email" placeholder="you@email.com" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Password
              <Input type="password" placeholder="Create password" />
            </label>
            <Button type="button" size="lg">
              Register
            </Button>
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-foreground transition-colors hover:text-primary"
              >
                Login
              </Link>
            </p>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}

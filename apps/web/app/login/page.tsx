import type { Metadata } from "next"
import Link from "next/link"
import { CalendarDays, LockKeyhole, Trophy } from "lucide-react"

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
  title: "Login - PlayO",
  description:
    "Login to manage court bookings, Open Play sessions, and PlayO membership.",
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
  { label: "Register", href: "/register" },
  { label: "Contact", href: "/#contact" },
]

const highlights = [
  "Court booking history",
  "Open Play requests",
  "Membership access",
]

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader navItems={navItems} menuItems={menuItems} tone="light" />

      <section className="mx-auto grid min-h-screen max-w-7xl gap-10 px-4 pt-32 pb-12 sm:px-6 lg:grid-cols-[1fr_26rem] lg:items-center lg:px-8">
        <div>
          <p className="text-lg font-medium text-primary">Member Access</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-normal text-balance sm:text-7xl">
            Welcome back to your{" "}
            <span className="font-semibold">sport routine.</span>
          </h1>
          <p className="mt-6 max-w-2xl leading-7 text-muted-foreground">
            Continue booking courts, joining Open Play sessions, and managing
            your membership from one compact account.
          </p>
          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item}
                className="rounded-[min(var(--radius-3xl),20px)] bg-secondary p-4"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-background text-foreground">
                  <CalendarDays className="size-4" aria-hidden="true" />
                </span>
                <p className="mt-4 text-sm font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <LockKeyhole className="size-5" aria-hidden="true" />
            </div>
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Enter your account details to continue.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5">
            <label className="grid gap-2 text-sm font-medium">
              Email address
              <Input type="email" placeholder="you@email.com" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Password
              <Input type="password" placeholder="Your password" />
            </label>
            <Button type="button" size="lg">
              Login
            </Button>
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
              <Link
                href="#"
                className="transition-colors hover:text-foreground"
              >
                Forgot password?
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-primary"
              >
                Create account
                <Trophy className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}

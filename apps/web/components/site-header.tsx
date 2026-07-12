"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clock3, MapPin, Menu } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

type NavItem = {
  label: string
  href: string
}

type SiteHeaderProps = {
  navItems: NavItem[]
  menuItems: NavItem[]
  tone?: "dark" | "light"
}

function AnimatedNavLabel({ label }: { label: string }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-out group-hover:-translate-y-full">
        {label}
      </span>
      <span className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0">
        {label}
      </span>
    </span>
  )
}

function BrandLogo() {
  return (
    <span className="inline-flex items-center">
      <Image
        src="/logo.svg"
        alt="PlayO"
        width={200}
        height={48}
        priority
        unoptimized
        className="h-7 w-auto dark:hidden"
      />
      <Image
        src="/logo-light.svg"
        alt=""
        width={200}
        height={48}
        priority
        unoptimized
        aria-hidden="true"
        className="hidden h-7 w-auto dark:block"
      />
    </span>
  )
}

export function SiteHeader({
  navItems,
  menuItems,
  tone = "dark",
}: SiteHeaderProps) {
  // Pages with a hero image behind the header get more breathing room above
  // the capsule; plain pages (tone="light") sit closer to the top edge.
  const topOffset = tone === "light" ? "top-3" : "top-5"

  return (
    <header className={cn("absolute inset-x-0 z-20 px-4 sm:px-6 lg:px-8", topOffset)}>
      <div
        className={cn(
          "mx-auto flex w-full max-w-6xl items-center justify-between gap-6 rounded-full border border-border/60 bg-background/85 py-2.5 pr-2.5 pl-5 text-foreground shadow-lg shadow-black/[0.06] backdrop-blur-xl dark:shadow-black/30"
        )}
      >
        <Link href="/" className="inline-flex items-center" aria-label="PlayO home">
          <BrandLogo />
        </Link>

        <div className="ml-auto hidden items-center gap-6 lg:flex xl:gap-8">
          <nav
            className="flex items-center gap-6 text-sm font-medium xl:gap-8"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group overflow-hidden transition-colors hover:text-primary"
              >
                <AnimatedNavLabel label={item.label} />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild size="lg" variant="secondary">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild size="lg">
              <Link href="/register">Register</Link>
            </Button>
          </div>
        </div>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="secondary"
                size="icon-lg"
                aria-label="Open navigation menu"
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <div className="flex items-center">
                  <BrandLogo />
                  <SheetTitle className="sr-only">PlayO</SheetTitle>
                </div>
                <SheetDescription>
                  Court booking, training programs, memberships, and community
                  events.
                </SheetDescription>
              </SheetHeader>
              <Separator />

              <div className="grid gap-2 p-6">
                {menuItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between rounded-2xl px-3 py-2.5 text-base font-medium transition-colors hover:bg-muted"
                    >
                      <AnimatedNavLabel label={item.label} />
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </SheetClose>
                ))}
              </div>

              <div className="px-6">
                <Separator />
                <div className="grid gap-3 py-6 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="size-4" aria-hidden="true" />
                    24 Arena Street
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock3 className="size-4" aria-hidden="true" />
                    06:00 - 23:00
                  </span>
                </div>
              </div>

              <SheetFooter>
                <div className="grid w-full gap-2 sm:grid-cols-2">
                  <SheetClose asChild>
                    <Button asChild size="lg" variant="secondary">
                      <Link href="/login">Login</Link>
                    </Button>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button asChild size="lg">
                      <Link href="/register">Register</Link>
                    </Button>
                  </SheetClose>
                </div>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

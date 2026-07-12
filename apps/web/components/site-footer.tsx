"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

function SiteFooter() {
  return (
    <footer className="bg-neutral-950 px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.55fr_0.55fr_1fr]">
          <ScrollReveal direction="left">
            <Link href="/" className="inline-flex" aria-label="PlayO home">
              <Image
                src="/logo-light.svg"
                alt="PlayO"
                width={200}
                height={48}
                unoptimized
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-8 text-sm text-white/45">Get in touch with us</p>
            <Link
              href="mailto:hello@playo.app"
              className="mt-3 inline-flex text-sm text-white/60 transition-colors hover:text-white"
            >
              hello@playo.app
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={0.05} direction="right">
            <h3 className="text-sm font-medium text-white/45">Navigation</h3>
            <nav className="mt-5 grid gap-3 text-sm text-white/60">
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <Link
                href="/courts"
                className="transition-colors hover:text-white"
              >
                Courts
              </Link>
              <Link
                href="/clubs"
                className="transition-colors hover:text-white"
              >
                Open Play
              </Link>
              <Link
                href="/about"
                className="transition-colors hover:text-white"
              >
                About
              </Link>
              <Link
                href="/price"
                className="transition-colors hover:text-white"
              >
                Membership
              </Link>
              <Link href="/blog" className="transition-colors hover:text-white">
                Blog
              </Link>
              <Link
                href="/#events"
                className="transition-colors hover:text-white"
              >
                Events
              </Link>
              <Link
                href="/#contact"
                className="transition-colors hover:text-white"
              >
                Contact
              </Link>
            </nav>
          </ScrollReveal>

          <ScrollReveal delay={0.1} direction="left">
            <h3 className="text-sm font-medium text-white/45">Social</h3>
            <nav className="mt-5 grid gap-3 text-sm text-white/60">
              <Link href="#" className="transition-colors hover:text-white">
                Instagram
              </Link>
              <Link href="#" className="transition-colors hover:text-white">
                LinkedIn
              </Link>
              <Link href="#" className="transition-colors hover:text-white">
                Facebook
              </Link>
            </nav>
          </ScrollReveal>

          <ScrollReveal delay={0.15} direction="right">
            <h3 className="text-sm font-medium text-white/45">
              Your Email Address
            </h3>
            <p className="mt-5 text-sm text-white/50">
              Get updates on new courts, events, and member programs.
            </p>
            <form className="mt-5 grid gap-3 sm:max-w-md sm:grid-cols-[1fr_auto] lg:grid-cols-1 xl:grid-cols-[1fr_auto]">
              <Input
                type="email"
                placeholder="Email Address"
                aria-label="Email address"
                className="border-white/10 bg-white text-neutral-950 placeholder:text-neutral-500"
              />
              <Button size="lg">Subscribe</Button>
            </form>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="left">
          <Separator className="my-12 bg-white/10" />
        </ScrollReveal>

        <ScrollReveal direction="up">
          <div className="relative overflow-hidden rounded-[min(var(--radius-4xl),28px)] border border-primary/25 bg-primary/[0.07] px-6 py-14 text-center sm:py-16">
            <span className="absolute top-0 left-0 size-10 border-t border-l border-primary/40" />
            <span className="absolute top-0 right-0 size-10 border-t border-r border-primary/40" />
            <span className="absolute bottom-0 left-0 size-10 border-b border-l border-primary/40" />
            <span className="absolute right-0 bottom-0 size-10 border-r border-b border-primary/40" />
            <p className="text-sm font-medium text-primary">Ready to play?</p>
            <h2 className="mx-auto mt-4 max-w-xl text-3xl leading-tight text-balance text-white sm:text-5xl">
              Your next court is a few taps away.
            </h2>
            <Button asChild size="lg" className="mt-8">
              <Link href="/courts">
                Book a Court
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal
          direction="left"
          className="mt-10 grid gap-4 text-sm text-white/45 sm:grid-cols-3 sm:items-center"
        >
          <p>© 2026 PlayO. All rights reserved.</p>
          <Link
            href="#"
            className="transition-colors hover:text-white sm:text-center"
          >
            Privacy Policy
          </Link>
          <p className="sm:text-right">
            Designed for{" "}
            <span className="text-white/60">active communities</span>
          </p>
        </ScrollReveal>
      </div>
    </footer>
  )
}

export { SiteFooter }

import Image from "next/image"

import { ScrollReveal } from "@/components/scroll-reveal"
import { Card } from "@/components/ui/card"

function AboutPurposeSection() {
  return (
    <section className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal direction="up">
            <h2 className="text-3xl font-semibold tracking-normal text-balance sm:text-5xl">
              Play with purpose
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.08} direction="up">
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-pretty text-muted-foreground">
              PlayO offers ready-to-book courts, club programs, gym access,
              and trainer support designed to help every player move with
              confidence.
            </p>
          </ScrollReveal>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-4 lg:grid-cols-2">
          <div className="grid gap-4">
            <ScrollReveal direction="left">
              <Card className="relative min-h-[420px] overflow-hidden bg-neutral-950 py-0 text-white">
                <div className="pointer-events-none absolute -top-24 -left-28 size-60 rounded-full border-[10px] border-white/10" />
                <div className="pointer-events-none absolute -right-28 -bottom-28 size-72 rounded-full border-[10px] border-white/10" />
                <div className="relative z-10 flex min-h-[420px] flex-col justify-between p-7 sm:p-10">
                  <h3 className="text-3xl font-semibold text-balance">
                    Our mission
                  </h3>
                  <p className="max-w-lg leading-7 text-pretty text-white/75">
                    We create an inclusive sport center where players can book
                    courts, find clubs, train in the gym, and build better
                    routines with supportive coaching.
                  </p>
                </div>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.08} direction="left">
              <Card className="overflow-hidden py-0">
                <div className="relative aspect-[2.55/1] bg-muted">
                  <Image
                    src="/courts/tennis-court.webp"
                    alt="Tennis court equipment ready for play"
                    fill
                    sizes="(min-width: 1024px) 512px, 100vw"
                    className="object-cover"
                  />
                </div>
              </Card>
            </ScrollReveal>
          </div>

          <div className="grid gap-4">
            <ScrollReveal delay={0.04} direction="right">
              <Card className="overflow-hidden py-0">
                <div className="relative aspect-[2.55/1] bg-muted">
                  <Image
                    src="/courts/badminton-court.webp"
                    alt="Members meeting before a sport center session"
                    fill
                    sizes="(min-width: 1024px) 512px, 100vw"
                    className="object-cover"
                  />
                </div>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.12} direction="right">
              <Card className="relative min-h-[420px] overflow-hidden py-0">
                <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full border-[10px] border-muted" />
                <div className="pointer-events-none absolute -bottom-32 -left-32 size-80 rounded-full border-[10px] border-muted" />
                <div className="relative z-10 flex min-h-[420px] flex-col justify-between p-7 sm:p-10">
                  <h3 className="text-3xl font-semibold text-balance">
                    Our vision
                  </h3>
                  <p className="max-w-lg leading-7 text-pretty text-muted-foreground">
                    We aim to be the most trusted local hub for court rentals,
                    club discovery, fitness access, private trainers, events,
                    and community leagues.
                  </p>
                </div>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export { AboutPurposeSection }

"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { cn } from "@/lib/utils"

const gymTrainerItems = [
  {
    title: "Strength & Cardio Zones",
    description:
      "Modern equipment for warmups, strength work, conditioning, and recovery after court sessions.",
    image: "/courts/fitness-studio.webp",
    alt: "Sport center gym facilities with strength and cardio equipment",
  },
  {
    title: "Private Trainer Sessions",
    description:
      "Personal coaching for members who want structured strength plans, form checks, and steady progress.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=85",
    alt: "Private trainer guiding a gym member during a workout",
  },
  {
    title: "Sport-Specific Conditioning",
    description:
      "Training blocks for tennis, futsal, basketball, badminton, and general performance goals.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=85",
    alt: "Athlete training in a sport conditioning session",
  },
  {
    title: "Recovery & Mobility Support",
    description:
      "Mobility routines, cooldown guidance, and recovery-friendly spaces for consistent movement.",
    image:
      "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=1200&q=85",
    alt: "Athlete stretching during a recovery and mobility session",
  },
]

function GymTrainerSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeItem = gymTrainerItems[activeIndex]

  return (
    <section
      id="gym-trainer"
      className="bg-muted/40 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="max-w-2xl">
            <ScrollReveal direction="left">
              <p className="text-lg font-medium text-primary">
                Gym & private trainer
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.05} direction="left">
              <h2 className="mt-4 text-3xl font-normal text-balance sm:text-5xl">
                <span className="font-semibold">Train better</span> before and
                after every match.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1} direction="left">
              <p className="mt-4 leading-7 text-pretty text-muted-foreground">
                Members can use dedicated gym facilities, book private trainers,
                and follow sport-focused plans from the same sport center hub.
              </p>
            </ScrollReveal>

            <div className="mt-10 border-t border-border">
              {gymTrainerItems.map((item, index) => {
                const isActive = activeIndex === index

                return (
                  <ScrollReveal
                    key={item.title}
                    delay={index * 0.05}
                    direction={index % 2 === 0 ? "left" : "right"}
                  >
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(index)}
                      className="group flex w-full items-start justify-between gap-5 border-b border-border py-5 text-left transition-colors hover:text-primary"
                    >
                      <span className="min-w-0">
                        <span className="block text-2xl font-medium text-balance">
                          {item.title}
                        </span>
                        {isActive && (
                          <span className="mt-4 block max-w-md leading-7 text-pretty text-muted-foreground">
                            {item.description}
                          </span>
                        )}
                      </span>
                      <span
                        className={cn(
                          "mt-1 flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
                          isActive && "bg-primary text-primary-foreground"
                        )}
                      >
                        <ArrowRight className="size-5" aria-hidden="true" />
                      </span>
                    </button>
                  </ScrollReveal>
                )
              })}
            </div>
          </div>

          <ScrollReveal
            direction="right"
            className="relative min-h-[480px] overflow-hidden rounded-[min(var(--radius-4xl),24px)] bg-card shadow-sm ring-1 ring-foreground/5 sm:min-h-[560px] lg:min-h-[650px] dark:ring-foreground/10"
          >
            <Image
              key={activeItem.image}
              src={activeItem.image}
              alt={activeItem.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export { GymTrainerSection }

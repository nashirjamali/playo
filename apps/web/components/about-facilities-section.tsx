"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { motion } from "motion/react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { cn } from "@/lib/utils"

const facilityItems = [
  {
    title: "Personalized Coaching",
    description:
      "Private trainer support with movement feedback, tactical notes, and training plans tailored to your goals.",
    image: "/courts/fitness-studio.webp",
    alt: "Sport center gym equipment for private trainer sessions",
  },
  {
    title: "Premium Court Experience",
    description:
      "Top-tier courts, maintained for professional-grade play, so every match feels focused and smooth.",
    image: "/courts/tennis-court.webp",
    alt: "Premium outdoor court managed by PlayO",
  },
  {
    title: "Inclusive Sport Community",
    description:
      "Join clubs, meet steady playing partners, and grow through a community that welcomes every level.",
    image: "/courts/futsal-arena.webp",
    alt: "Community futsal field for club sessions at PlayO",
  },
]

function AboutFacilitiesSection() {
  const [activeIndex, setActiveIndex] = React.useState(1)
  const activeItem = facilityItems[activeIndex]

  return (
    <section id="facilities" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-20">
        <div>
          <ScrollReveal direction="left">
            <h2 className="text-3xl font-normal text-balance sm:text-5xl">
              All levels{" "}
              <span className="font-semibold">welcome to improve.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.06} direction="left">
            <p className="mt-6 max-w-lg leading-7 text-pretty text-muted-foreground">
              Leverage video feedback, tactical breakdowns, and training plans —
              all designed to accelerate your development.
            </p>
          </ScrollReveal>

          <div className="mt-12 border-t">
            {facilityItems.map((item, index) => {
              const isActive = activeIndex === index

              return (
                <ScrollReveal
                  key={item.title}
                  delay={0.1 + index * 0.05}
                  direction="left"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={cn(
                      "group grid w-full grid-cols-[1fr_auto] gap-4 border-b py-6 text-left transition-colors",
                      isActive ? "border-primary" : "border-border"
                    )}
                    aria-pressed={isActive}
                  >
                    <span>
                      <span className="block text-xl font-semibold tracking-normal text-foreground transition-colors group-hover:text-primary">
                        {item.title}
                      </span>
                      <motion.span
                        initial={false}
                        animate={{
                          height: isActive ? "auto" : 0,
                          opacity: isActive ? 1 : 0,
                          marginTop: isActive ? 16 : 0,
                        }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="block overflow-hidden"
                      >
                        <span className="block max-w-lg leading-7 text-muted-foreground">
                          {item.description}
                        </span>
                      </motion.span>
                    </span>

                    <span
                      className={cn(
                        "flex size-11 items-center justify-center rounded-full transition-colors",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-foreground group-hover:bg-primary group-hover:text-primary-foreground"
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

        <ScrollReveal delay={0.08} direction="right">
          <div className="relative aspect-[1.22/1] overflow-hidden rounded-[min(var(--radius-4xl),28px)] bg-muted">
            <motion.div
              key={activeItem.image}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export { AboutFacilitiesSection }

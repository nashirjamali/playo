"use client"

import * as React from "react"
import Image from "next/image"
import { Plus, X } from "lucide-react"

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ScrollReveal } from "@/components/scroll-reveal"

export type AboutValue = {
  title: string
  detail: string
  image: string
}

export function AboutUsValues({ values }: { values: AboutValue[] }) {
  const [activeIndex, setActiveIndex] = React.useState(0)

  return (
    <div className="mt-12 grid gap-x-2 gap-y-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
      {values.map((value, index) => {
        const isActive = activeIndex === index

        return (
          <Popover
            key={value.title}
            open={isActive}
            onOpenChange={(open) => setActiveIndex(open ? index : -1)}
          >
            <ScrollReveal
              delay={index * 0.04}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <div className="relative flex flex-col items-center">
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-label={`Show ${value.title}`}
                  data-active={isActive}
                  className="group relative flex size-36 items-center justify-center overflow-hidden rounded-full bg-card shadow-sm ring-1 ring-foreground/10 transition duration-300 hover:scale-105 data-[active=true]:scale-105 data-[active=true]:ring-4 data-[active=true]:ring-primary/20"
                  onClick={() => setActiveIndex(index)}
                >
                  <Image
                    src={value.image}
                    alt=""
                    fill
                    unoptimized
                    loading="eager"
                    sizes="144px"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/35" />
                  <span className="relative z-10 px-3 text-center text-lg leading-tight font-semibold text-white">
                    {value.title}
                  </span>
                </button>

                <PopoverTrigger asChild>
                  <button
                    type="button"
                    aria-label={
                      isActive ? `Hide ${value.title}` : `Open ${value.title}`
                    }
                    className={`relative z-20 -mt-5 flex size-12 items-center justify-center rounded-full shadow-md ring-4 ring-background transition duration-300 hover:bg-primary/80 data-[active=true]:scale-105 ${isActive ? "bg-primary" : "bg-secondary"}`}
                    data-active={isActive}
                  >
                    {isActive ? (
                      <X className="size-5" aria-hidden="true" />
                    ) : (
                      <Plus className="size-5" aria-hidden="true" />
                    )}
                  </button>
                </PopoverTrigger>

                <PopoverContent side="bottom" align="center" sideOffset={10}>
                  <PopoverHeader>
                    <PopoverTitle>{value.title}</PopoverTitle>
                    <PopoverDescription>{value.detail}</PopoverDescription>
                  </PopoverHeader>
                </PopoverContent>
              </div>
            </ScrollReveal>
          </Popover>
        )
      })}
    </div>
  )
}

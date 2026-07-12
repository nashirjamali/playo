"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export type HeroCourt = {
  title: string
  category: string
  priceRange: string
  image: string
}

export function HeroCourtSlider({ courts }: { courts: HeroCourt[] }) {
  const sliderRef = React.useRef<HTMLDivElement>(null)
  const dragRef = React.useRef({
    active: false,
    moved: false,
    startX: 0,
    scrollLeft: 0,
  })
  const [isDragging, setIsDragging] = React.useState(false)

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (!sliderRef.current) {
      return
    }

    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      scrollLeft: sliderRef.current.scrollLeft,
    }
    setIsDragging(true)
    sliderRef.current.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const state = dragRef.current

    if (!state.active || !sliderRef.current) {
      return
    }

    const delta = event.clientX - state.startX

    if (Math.abs(delta) > 4) {
      state.moved = true
    }

    sliderRef.current.scrollLeft = state.scrollLeft - delta
  }

  function handlePointerEnd(event: React.PointerEvent<HTMLDivElement>) {
    dragRef.current.active = false
    setIsDragging(false)

    if (sliderRef.current?.hasPointerCapture(event.pointerId)) {
      sliderRef.current.releasePointerCapture(event.pointerId)
    }
  }

  function handleClickCapture(event: React.MouseEvent<HTMLDivElement>) {
    if (!dragRef.current.moved) {
      return
    }

    event.preventDefault()
    event.stopPropagation()
    dragRef.current.moved = false
  }

  return (
    <section className="mt-14 sm:mt-16" aria-label="Available courts">
      <div
        ref={sliderRef}
        className={[
          "-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 select-none sm:-mx-6 sm:px-6 lg:-mx-8 lg:w-[calc(100vw-max(0px,(100vw-80rem)/2))] lg:px-8",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        ].join(" ")}
        onClickCapture={handleClickCapture}
        onPointerCancel={handlePointerEnd}
        onPointerDown={handlePointerDown}
        onPointerLeave={handlePointerEnd}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
      >
        {courts.map((court) => (
          <article
            key={court.title}
            className="group min-w-[82vw] snap-start overflow-hidden rounded-[min(var(--radius-4xl),24px)] bg-card shadow-sm ring-1 ring-foreground/5 sm:min-w-[380px] lg:min-w-[460px]"
          >
            <Link
              href="/courts"
              className="relative block aspect-[4/3] overflow-hidden"
            >
              <Image
                src={court.image}
                alt={court.title}
                fill
                unoptimized
                sizes="(min-width: 1024px) 460px, (min-width: 640px) 380px, 82vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/20" />
              <div className="absolute inset-0 flex flex-col justify-between p-5">
                <h3 className="max-w-64 text-2xl font-medium text-balance text-white">
                  {court.title}
                </h3>
                <div className="flex items-end justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex h-5 items-center rounded-2xl bg-background/85 px-2 text-xs font-medium text-foreground">
                      {court.category}
                    </span>
                    <span className="inline-flex h-5 items-center rounded-2xl bg-background/85 px-2 text-xs font-medium text-foreground">
                      {court.priceRange}
                    </span>
                  </div>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-foreground transition-colors group-hover:bg-background/90">
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

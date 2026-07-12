"use client"

import * as React from "react"
import { Star } from "lucide-react"
import { useReducedMotion } from "motion/react"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export type Testimonial = {
  quote: string
  name: string
  role: string
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

function TestimonialsSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const groupRef = React.useRef<HTMLDivElement>(null)
  const trackRef = React.useRef<HTMLDivElement>(null)
  const loopWidthRef = React.useRef(0)
  const offsetRef = React.useRef(0)
  const pausedRef = React.useRef(false)
  const dragRef = React.useRef({
    active: false,
    startOffset: 0,
    startX: 0,
  })
  const shouldReduceMotion = useReducedMotion()

  const normalizeOffset = React.useCallback((value: number) => {
    const loopWidth = loopWidthRef.current

    if (loopWidth <= 0) {
      return 0
    }

    return ((value % loopWidth) + loopWidth) % loopWidth
  }, [])

  const applyOffset = React.useCallback(() => {
    const track = trackRef.current

    if (!track) {
      return
    }

    track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`
  }, [])

  const setOffset = React.useCallback(
    (value: number) => {
      offsetRef.current = normalizeOffset(value)
      applyOffset()
    },
    [applyOffset, normalizeOffset]
  )

  React.useEffect(() => {
    const group = groupRef.current
    const track = trackRef.current

    if (!group || !track) {
      return
    }

    function measureTrack() {
      const currentGroup = groupRef.current
      const currentTrack = trackRef.current

      if (!currentGroup || !currentTrack) {
        return
      }

      const gap = Number.parseFloat(
        window.getComputedStyle(currentTrack).columnGap || "0"
      )

      loopWidthRef.current = currentGroup.getBoundingClientRect().width + gap
      setOffset(offsetRef.current)
    }

    measureTrack()

    const resizeObserver = new ResizeObserver(measureTrack)
    resizeObserver.observe(group)
    resizeObserver.observe(track)
    window.addEventListener("resize", measureTrack)

    let frame = 0
    let lastTime = performance.now()

    function tick(time: number) {
      const elapsed = Math.min(time - lastTime, 48)
      lastTime = time

      if (!pausedRef.current && loopWidthRef.current > 0) {
        setOffset(offsetRef.current + elapsed * 0.045)
      }

      frame = requestAnimationFrame(tick)
    }

    if (!shouldReduceMotion) {
      frame = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      window.removeEventListener("resize", measureTrack)
    }
  }, [setOffset, shouldReduceMotion])

  const renderCards = (isDuplicate = false) =>
    testimonials.map((testimonial, index) => (
      <Card
        key={`${testimonial.name}-${isDuplicate ? "copy" : "main"}`}
        aria-hidden={isDuplicate}
        size="sm"
        className={cn(
          "min-h-[260px] w-[17rem] shrink-0 justify-between bg-background sm:w-[20rem] lg:w-[21rem]",
          index % 2 === 0 ? "mb-8" : "mt-8"
        )}
      >
        <CardHeader>
          <div className="flex gap-1 text-foreground" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, starIndex) => (
              <Star key={starIndex} className="size-4 fill-current" />
            ))}
          </div>
        </CardHeader>
        <CardContent>
          <p className="leading-7 text-pretty">
            &quot;{testimonial.quote}&quot;
          </p>
        </CardContent>
        <CardFooter className="items-center gap-4">
          <div className="flex size-11 items-center justify-center rounded-full bg-secondary text-sm font-medium text-secondary-foreground">
            {getInitials(testimonial.name)}
          </div>
          <div>
            <p className="font-medium">{testimonial.name}</p>
            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
          </div>
        </CardFooter>
      </Card>
    ))

  return (
    <div
      ref={viewportRef}
      aria-label="Player testimonials"
      className="-mx-4 cursor-grab touch-pan-y overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] px-4 select-none active:cursor-grabbing sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
      role="region"
      tabIndex={0}
      onPointerDown={(event) => {
        if (!event.isPrimary) {
          return
        }

        event.currentTarget.setPointerCapture(event.pointerId)
        pausedRef.current = true
        dragRef.current = {
          active: true,
          startOffset: offsetRef.current,
          startX: event.clientX,
        }
      }}
      onPointerMove={(event) => {
        if (!dragRef.current.active) {
          return
        }

        event.preventDefault()
        const delta = event.clientX - dragRef.current.startX
        setOffset(dragRef.current.startOffset - delta)
      }}
      onPointerUp={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }

        dragRef.current.active = false
        pausedRef.current = false
      }}
      onPointerCancel={() => {
        dragRef.current.active = false
        pausedRef.current = false
      }}
      onFocusCapture={() => {
        pausedRef.current = true
      }}
      onBlurCapture={() => {
        pausedRef.current = false
      }}
    >
      <div
        ref={trackRef}
        className="flex w-max gap-4 py-2 will-change-transform"
      >
        <div ref={groupRef} className="flex gap-4">
          {renderCards()}
        </div>
        <div className="flex gap-4" aria-hidden="true">
          {renderCards(true)}
        </div>
      </div>
    </div>
  )
}

export { TestimonialsSlider }

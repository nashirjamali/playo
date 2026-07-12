"use client"

import * as React from "react"
import Image from "next/image"

export type BrandLogo = {
  name: string
  src: string
  width: number
  height: number
}

export function BrandMarquee({ logos }: { logos: BrandLogo[] }) {
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const pausedRef = React.useRef(false)

  React.useEffect(() => {
    const viewport = viewportRef.current

    if (
      !viewport ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    let frame = 0
    let lastTime = performance.now()

    function tick(time: number) {
      if (!viewport) {
        return
      }

      const elapsed = time - lastTime
      lastTime = time

      if (!pausedRef.current && viewport.scrollWidth > viewport.clientWidth) {
        viewport.scrollLeft += elapsed * 0.07

        const resetAt = viewport.scrollWidth / 2

        if (viewport.scrollLeft >= resetAt) {
          viewport.scrollLeft -= resetAt
        }
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [])

  const repeatedLogos = [...logos, ...logos]

  return (
    <div
      ref={viewportRef}
      aria-label="Partner brands"
      className="[scrollbar-width:none] overflow-x-auto [&::-webkit-scrollbar]:hidden"
      onMouseEnter={() => {
        pausedRef.current = true
      }}
      onMouseLeave={() => {
        pausedRef.current = false
      }}
      onPointerDown={() => {
        pausedRef.current = true
      }}
      onPointerUp={() => {
        pausedRef.current = false
      }}
    >
      <div className="flex w-max items-center gap-8 py-2 sm:gap-12 sm:py-3 lg:gap-16">
        {repeatedLogos.map((logo, index) => {
          const isDuplicate = index >= logos.length

          return (
            <div
              key={`${logo.src}-${index}`}
              aria-hidden={isDuplicate}
              className="flex h-10 w-44 shrink-0 items-center justify-center sm:h-12 sm:w-56 lg:h-14 lg:w-72"
            >
              <Image
                src={logo.src}
                alt={isDuplicate ? "" : logo.name}
                width={logo.width}
                height={logo.height}
                sizes="(min-width: 1024px) 288px, (min-width: 640px) 224px, 176px"
                className="max-h-8 w-auto object-contain opacity-45 brightness-0 sm:max-h-9 lg:max-h-10 dark:opacity-55 dark:invert"
                draggable={false}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

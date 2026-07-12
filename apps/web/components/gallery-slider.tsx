"use client"

import * as React from "react"
import Image from "next/image"

import { Card } from "@/components/ui/card"

export type GalleryImage = {
  alt: string
  src: string
}

function GallerySlider({ images }: { images: GalleryImage[] }) {
  const sliderRef = React.useRef<HTMLDivElement>(null)
  const dragRef = React.useRef({
    active: false,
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
    sliderRef.current.scrollLeft = state.scrollLeft - delta
  }

  function handlePointerEnd(event: React.PointerEvent<HTMLDivElement>) {
    dragRef.current.active = false
    setIsDragging(false)

    if (sliderRef.current?.hasPointerCapture(event.pointerId)) {
      sliderRef.current.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <div
      ref={sliderRef}
      aria-label="Sport center gallery"
      className={[
        "-mx-4 mt-10 overflow-x-auto px-4 pb-10 select-none sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0",
        "touch-pan-y [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        isDragging ? "cursor-grabbing" : "cursor-grab",
      ].join(" ")}
      onPointerCancel={handlePointerEnd}
      onPointerDown={handlePointerDown}
      onPointerLeave={handlePointerEnd}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
    >
      <div className="flex snap-x snap-mandatory items-start gap-4">
        {images.map((image, index) => (
          <Card
            key={image.src}
            className={[
              "w-[18rem] shrink-0 snap-start py-0 sm:w-[22rem] lg:w-[24rem]",
              index % 2 === 0 ? "mt-8" : "",
            ].join(" ")}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 384px, (min-width: 640px) 352px, 288px"
                className="pointer-events-none object-cover"
                draggable={false}
              />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export { GallerySlider }

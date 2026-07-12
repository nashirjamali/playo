"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, CalendarDays, Check, Clock3, MapPin } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import type { Court, CourtUnit } from "@playo/shared-types"

const timeGroups = [
  {
    label: "Morning",
    slots: ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00"],
  },
  {
    label: "Afternoon",
    slots: ["12:00", "13:00", "14:00", "15:00", "16:00"],
  },
  {
    label: "Evening",
    slots: ["17:00", "18:00", "19:00", "20:00", "21:00"],
  },
]

const allSlots = timeGroups.flatMap((group) => group.slots)

function getUpcomingDates() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return Array.from({ length: 7 }).map((_, index) => {
    const date = new Date(today)
    date.setDate(today.getDate() + index)

    return {
      id: date.toISOString(),
      day: index === 0 ? "Today" : index === 1 ? "Tomorrow" : formatDay(date),
      date: formatDate(date),
      month: formatMonth(date),
    }
  })
}

function formatDay(date: Date) {
  return date.toLocaleDateString("en-US", { weekday: "short" })
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { day: "2-digit" })
}

function formatMonth(date: Date) {
  return date.toLocaleDateString("en-US", { month: "short" })
}

function isSlotUnavailable(slot: string, unit: CourtUnit, dateIndex: number) {
  if (unit.unavailableSlots.includes(slot)) {
    return true
  }

  return dateIndex % 3 === 2 && (slot === "18:00" || slot === "19:00")
}

function getAvailableSlot(unit: CourtUnit, dateIndex: number) {
  return allSlots.find((slot) => !isSlotUnavailable(slot, unit, dateIndex))
}

function CourtBookingPanel({ court }: { court: Court }) {
  const dates = React.useMemo(() => getUpcomingDates(), [])
  const [selectedDateIndex, setSelectedDateIndex] = React.useState(0)
  const [selectedUnitId, setSelectedUnitId] = React.useState(court.units[0]?.id)
  const selectedUnit =
    court.units.find((unit) => unit.id === selectedUnitId) ?? court.units[0]
  const [requestedSlot, setRequestedSlot] = React.useState(
    selectedUnit ? getAvailableSlot(selectedUnit, 0) : undefined
  )
  const selectedSlot =
    selectedUnit &&
    requestedSlot &&
    !isSlotUnavailable(requestedSlot, selectedUnit, selectedDateIndex)
      ? requestedSlot
      : selectedUnit
        ? getAvailableSlot(selectedUnit, selectedDateIndex)
        : undefined
  const selectedDate = dates[selectedDateIndex]
  const checkoutHref =
    selectedUnit && selectedDate && selectedSlot
      ? `/checkout/court?${new URLSearchParams({
          court: court.slug,
          unit: selectedUnit.id,
          date: `${selectedDate.day}, ${selectedDate.date} ${selectedDate.month}`,
          time: `${selectedSlot} - ${getEndTime(selectedSlot)}`,
        })}`
      : `/checkout/court?court=${court.slug}`

  function handleUnitChange(unit: CourtUnit) {
    setSelectedUnitId(unit.id)

    if (
      !selectedSlot ||
      isSlotUnavailable(selectedSlot, unit, selectedDateIndex)
    ) {
      setRequestedSlot(getAvailableSlot(unit, selectedDateIndex))
    }
  }

  function handleDateChange(index: number) {
    setSelectedDateIndex(index)

    if (
      selectedUnit &&
      selectedSlot &&
      isSlotUnavailable(selectedSlot, selectedUnit, index)
    ) {
      setRequestedSlot(getAvailableSlot(selectedUnit, index))
    }
  }

  return (
    <section id="booking" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_24rem] lg:items-start">
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Choose your schedule</CardTitle>
              <CardDescription>
                Select a date, available time, and court area before sending a
                booking request.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-8">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <CalendarDays className="size-4 text-primary" />
                  <p className="font-medium">Date</p>
                </div>
                <div className="-mx-1 [scrollbar-width:none] overflow-x-auto px-1 [&::-webkit-scrollbar]:hidden">
                  <div className="flex gap-2">
                    {dates.map((date, index) => {
                      const isSelected = selectedDateIndex === index

                      return (
                        <button
                          key={date.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleDateChange(index)}
                          className={cn(
                            "min-w-24 rounded-2xl border p-3 text-left transition-colors",
                            isSelected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background hover:bg-muted"
                          )}
                        >
                          <span className="block text-xs font-medium opacity-75">
                            {date.day}
                          </span>
                          <span className="mt-2 block text-2xl font-medium">
                            {date.date}
                          </span>
                          <span className="block text-xs opacity-75">
                            {date.month}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2">
                  <MapPin className="size-4 text-primary" />
                  <p className="font-medium">Court area</p>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  {court.units.map((unit) => {
                    const isSelected = selectedUnit?.id === unit.id

                    return (
                      <button
                        key={unit.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleUnitChange(unit)}
                        className={cn(
                          "rounded-2xl border p-4 text-left transition-colors",
                          isSelected
                            ? "border-primary bg-primary/10"
                            : "border-border bg-background hover:bg-muted"
                        )}
                      >
                        <span className="flex items-start justify-between gap-3">
                          <span>
                            <span className="block font-medium">
                              {unit.name}
                            </span>
                            <span className="mt-1 block text-sm text-muted-foreground">
                              {unit.surface}
                            </span>
                          </span>
                          {isSelected ? (
                            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                              <Check className="size-4" aria-hidden="true" />
                            </span>
                          ) : null}
                        </span>
                        <span className="mt-4 flex flex-wrap items-center gap-2">
                          <Badge variant="secondary">{unit.status}</Badge>
                          <span className="text-sm font-medium">
                            {unit.price}
                          </span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2">
                  <Clock3 className="size-4 text-primary" />
                  <p className="font-medium">Time</p>
                </div>
                <div className="grid gap-5">
                  {timeGroups.map((group) => (
                    <div key={group.label}>
                      <p className="mb-2 text-sm font-medium text-muted-foreground">
                        {group.label}
                      </p>
                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                        {group.slots.map((slot) => {
                          const isUnavailable =
                            !selectedUnit ||
                            isSlotUnavailable(
                              slot,
                              selectedUnit,
                              selectedDateIndex
                            )
                          const isSelected = selectedSlot === slot

                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isUnavailable}
                              aria-pressed={isSelected}
                              onClick={() => setRequestedSlot(slot)}
                              className={cn(
                                "rounded-2xl border px-3 py-3 text-sm font-medium transition-colors",
                                isSelected
                                  ? "border-primary bg-primary text-primary-foreground"
                                  : "border-border bg-background hover:bg-muted",
                                isUnavailable &&
                                  "cursor-not-allowed border-border bg-muted text-muted-foreground line-through opacity-60"
                              )}
                            >
                              {slot}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="lg:sticky lg:top-6">
          <CardHeader>
            <CardTitle>Booking summary</CardTitle>
            <CardDescription>
              Review your selected date, time, and court area.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="rounded-2xl bg-secondary p-4">
              <p className="text-sm text-muted-foreground">Court</p>
              <p className="mt-1 font-medium">{court.title}</p>
            </div>

            <div className="grid gap-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium">
                  {selectedDate?.day}, {selectedDate?.date}{" "}
                  {selectedDate?.month}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Time</span>
                <span className="font-medium">
                  {selectedSlot
                    ? `${selectedSlot} - ${getEndTime(selectedSlot)}`
                    : "-"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">Area</span>
                <span className="font-medium">{selectedUnit?.name}</span>
              </div>
            </div>

            <Separator />

            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Estimated total</p>
                <p className="mt-1 text-3xl font-medium">
                  {selectedUnit?.price.replace("/hr", "")}
                </p>
              </div>
              <Badge variant="secondary">1 hour</Badge>
            </div>
          </CardContent>
          <CardFooter className="grid gap-3">
            <Button asChild size="lg" className="w-full">
              <Link href={checkoutHref}>
                Booking Now
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            <p className="text-center text-xs leading-5 text-muted-foreground">
              Booking confirmation is handled by the venue team after checking
              final availability.
            </p>
          </CardFooter>
        </Card>
      </div>
    </section>
  )
}

function getEndTime(slot: string) {
  const [hour] = slot.split(":").map(Number)
  return `${String(hour + 1).padStart(2, "0")}:00`
}

export { CourtBookingPanel }

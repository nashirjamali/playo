"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  SlidersHorizontal,
  Users,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

export type MainBarengSession = {
  title: string
  href: string
  sport: string
  level: string
  day: string
  time: string
  venue: string
  host: string
  price: string
  slotsLeft: number
  image: string
  tags: string[]
}

const sortOptions = [
  { label: "Soonest", value: "soonest" },
  { label: "Price", value: "price" },
  { label: "Slots", value: "slots" },
] as const

type SortValue = (typeof sortOptions)[number]["value"]

function MainBarengBoard({ sessions }: { sessions: MainBarengSession[] }) {
  const sports = React.useMemo(
    () => [
      "All",
      ...Array.from(new Set(sessions.map((session) => session.sport))),
    ],
    [sessions]
  )
  const [selectedSport, setSelectedSport] = React.useState("All")
  const [sortBy, setSortBy] = React.useState<SortValue>("soonest")
  const visibleSessions = React.useMemo(() => {
    const filteredSessions =
      selectedSport === "All"
        ? sessions
        : sessions.filter((session) => session.sport === selectedSport)

    return [...filteredSessions].sort((a, b) => {
      if (sortBy === "price") {
        return getPriceNumber(a.price) - getPriceNumber(b.price)
      }

      if (sortBy === "slots") {
        return b.slotsLeft - a.slotsLeft
      }

      return sessions.indexOf(a) - sessions.indexOf(b)
    })
  }, [selectedSport, sessions, sortBy])

  return (
    <section id="sessions" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[18rem_1fr] lg:items-start">
          <Card className="lg:sticky lg:top-6">
            <CardHeader>
              <div className="flex size-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <SlidersHorizontal className="size-5" aria-hidden="true" />
              </div>
              <CardTitle>Find a session</CardTitle>
              <CardDescription>
                Filter by sport and pick a game that matches your level.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div>
                <p className="mb-3 text-sm font-medium">Sport</p>
                <div className="flex flex-wrap gap-2">
                  {sports.map((sport) => (
                    <Button
                      key={sport}
                      type="button"
                      size="sm"
                      variant={
                        selectedSport === sport ? "default" : "secondary"
                      }
                      onClick={() => setSelectedSport(sport)}
                    >
                      {sport}
                    </Button>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <p className="mb-3 text-sm font-medium">Sort by</p>
                <div className="grid gap-2">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setSortBy(option.value)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
                        sortBy === option.value
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground hover:bg-muted"
                      )}
                    >
                      {option.label}
                      {sortBy === option.value ? (
                        <ArrowRight className="size-4" aria-hidden="true" />
                      ) : null}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {visibleSessions.map((session, index) => (
              <Card key={session.title} className="group overflow-hidden py-0">
                <Link
                  href={session.href}
                  className="grid min-h-[21rem] md:grid-cols-[16rem_1fr_auto]"
                >
                  <div className="relative min-h-64 overflow-hidden bg-muted md:min-h-full">
                    <Image
                      src={session.image}
                      alt={`${session.title} session`}
                      fill
                      sizes="(min-width: 1024px) 260px, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute right-4 bottom-4 left-4 flex flex-wrap gap-2">
                      {session.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-8 p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge>{session.sport}</Badge>
                        <Badge variant="secondary">{session.level}</Badge>
                      </div>
                      <h3 className="mt-5 max-w-2xl text-2xl font-semibold text-balance">
                        {session.title}
                      </h3>
                      <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
                        Hosted by {session.host}. Join a structured session with
                        clear level matching and confirmed court time.
                      </p>
                    </div>

                    <div className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays className="size-4" aria-hidden="true" />
                        {session.day}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Clock3 className="size-4" aria-hidden="true" />
                        {session.time}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin className="size-4" aria-hidden="true" />
                        {session.venue}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Users className="size-4" aria-hidden="true" />
                        {session.slotsLeft} slots left
                      </span>
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-4 border-t border-border p-5 sm:p-6 md:flex-col md:border-t-0 md:border-l">
                    <div className="md:text-right">
                      <p className="text-sm text-muted-foreground">
                        Start from
                      </p>
                      <p className="mt-1 text-2xl font-medium">
                        {session.price}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-full text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
                        index === 0 ? "bg-primary" : "bg-secondary"
                      )}
                    >
                      <ArrowRight className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function getPriceNumber(price: string) {
  return Number.parseInt(price.replace(/\D/g, ""), 10)
}

export { MainBarengBoard }

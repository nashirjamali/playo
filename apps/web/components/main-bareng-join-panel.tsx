"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Users } from "lucide-react"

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

type MainBarengJoinPanelProps = {
  capacity: number
  eventDate: string
  eventTime: string
  location: string
  paymentNote: string
  price: string
  sport: string
  joined: number
  slug: string
}

const levelOptions = ["Santai", "Menengah", "Kompetitif"]
const roleOptions = ["Pemain", "Cadangan", "Bawa teman"]

function MainBarengJoinPanel({
  capacity,
  eventDate,
  eventTime,
  joined,
  location,
  paymentNote,
  price,
  slug,
  sport,
}: MainBarengJoinPanelProps) {
  const [selectedLevel, setSelectedLevel] = React.useState(levelOptions[1])
  const [selectedRole, setSelectedRole] = React.useState(roleOptions[0])
  const slotsLeft = capacity - joined
  const checkoutHref = `/checkout/open-play?${new URLSearchParams({
    club: slug,
    level: selectedLevel,
    role: selectedRole,
  })}`

  return (
    <Card id="join" className="lg:sticky lg:top-6">
      <CardHeader>
        <CardTitle>Join this session</CardTitle>
        <CardDescription>
          Request your spot and the host will confirm before the game starts.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">Start from</p>
            <p className="mt-1 text-4xl font-medium">
              {price}
              <span className="text-base text-muted-foreground">/player</span>
            </p>
          </div>
          <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Users className="size-5" aria-hidden="true" />
          </span>
        </div>

        <Separator />

        <div className="grid gap-3">
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="text-muted-foreground">Schedule</span>
            <span className="text-right font-medium">
              {eventDate}, {eventTime}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="text-muted-foreground">Location</span>
            <span className="text-right font-medium">{location}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-sm">
            <span className="text-muted-foreground">Availability</span>
            <span className="text-right font-medium">
              {slotsLeft} slots left
            </span>
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-medium">Your level</p>
          <div className="flex flex-wrap gap-2">
            {levelOptions.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedLevel(level)}
                className={cn(
                  "rounded-2xl px-3 py-1.5 text-sm font-medium transition-colors",
                  selectedLevel === level
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
                )}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-medium">Join as</p>
          <div className="grid gap-2">
            {roleOptions.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setSelectedRole(role)}
                className={cn(
                  "flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
                  selectedRole === role
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
                )}
              >
                {role}
                {selectedRole === role ? (
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                ) : null}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[min(var(--radius-3xl),20px)] bg-secondary p-4">
          <p className="text-sm font-medium">Request summary</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {sport} · {selectedLevel} · {selectedRole}
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {paymentNote}
          </p>
        </div>

        <Button asChild size="lg">
          <Link href={checkoutHref}>
            Request to Join
            <ArrowRight data-icon="inline-end" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}

export { MainBarengJoinPanel }

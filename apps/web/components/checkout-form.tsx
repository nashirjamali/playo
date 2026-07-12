"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRight, CreditCard, Landmark, WalletCards } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

type CheckoutFormProps = {
  ctaLabel: string
  total: string
  title: string
  confirmationText?: string
  contactDescription?: string
  notesDescription?: string
  notesPlaceholder?: string
  actionHref?: string
}

const paymentMethods = [
  {
    id: "card",
    label: "Card",
    description: "Visa, Mastercard, or debit card",
    icon: CreditCard,
  },
  {
    id: "transfer",
    label: "Bank Transfer",
    description: "Manual transfer with quick confirmation",
    icon: Landmark,
  },
  {
    id: "wallet",
    label: "E-Wallet",
    description: "Fast payment from your mobile wallet",
    icon: WalletCards,
  },
]

function CheckoutForm({
  confirmationText = "I understand that final availability is confirmed by PlayO before payment is captured.",
  actionHref,
  contactDescription = "We will send the booking receipt and confirmation to this contact.",
  ctaLabel,
  notesDescription = "Add any preference for the venue team or session host.",
  notesPlaceholder = "Example: need parking info or invoice name",
  title,
  total,
}: CheckoutFormProps) {
  const [paymentMethod, setPaymentMethod] = React.useState("card")

  return (
    <div className="grid gap-5">
      <Card>
        <CardHeader>
          <CardTitle>Contact details</CardTitle>
          <CardDescription>{contactDescription}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              Full name
              <Input placeholder="Your name" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Phone number
              <Input placeholder="+62 812 0000 0000" />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-medium">
            Email address
            <Input type="email" placeholder="you@email.com" />
          </label>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment method</CardTitle>
          <CardDescription>Pick how you&apos;d like to pay.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          {paymentMethods.map((method) => {
            const Icon = method.icon
            const isSelected = paymentMethod === method.id

            return (
              <button
                key={method.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setPaymentMethod(method.id)}
                className={cn(
                  "grid gap-4 rounded-[min(var(--radius-3xl),20px)] border p-4 text-left transition-colors sm:grid-cols-[auto_1fr_auto] sm:items-center",
                  isSelected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-background hover:bg-muted"
                )}
              >
                <span
                  className={cn(
                    "flex size-11 items-center justify-center rounded-full",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground"
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-medium">{method.label}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {method.description}
                  </span>
                </span>
                <span
                  className={cn(
                    "size-3 rounded-full",
                    isSelected ? "bg-primary" : "bg-border"
                  )}
                />
              </button>
            )
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notes</CardTitle>
          <CardDescription>{notesDescription}</CardDescription>
        </CardHeader>
        <CardContent>
          <label className="grid gap-2 text-sm font-medium">
            Message
            <Input placeholder={notesPlaceholder} />
          </label>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="grid gap-5">
          <div className="flex items-start gap-3">
            <input
              id="checkout-confirmation"
              type="checkbox"
              defaultChecked
              className="mt-1 size-4 accent-primary"
            />
            <label
              htmlFor="checkout-confirmation"
              className="text-sm leading-6 text-muted-foreground"
            >
              {confirmationText}
            </label>
          </div>

          <Separator />

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">{title}</p>
              <p className="mt-1 text-3xl font-medium">{total}</p>
            </div>
            {actionHref ? (
              <Button asChild size="lg">
                <Link href={actionHref}>
                  {ctaLabel}
                  <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            ) : (
              <Button type="button" size="lg">
                {ctaLabel}
                <ArrowRight data-icon="inline-end" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export { CheckoutForm }

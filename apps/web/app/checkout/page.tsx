import { redirect } from "next/navigation"

type CheckoutPageProps = {
  searchParams: Promise<{
    type?: string
    court?: string
    unit?: string
    date?: string
    time?: string
    club?: string
    level?: string
    role?: string
    plan?: string
  }>
}

export default async function CheckoutPage({
  searchParams,
}: CheckoutPageProps) {
  const params = await searchParams
  const nextParams = new URLSearchParams()

  if (params.type === "club") {
    if (params.club) nextParams.set("club", params.club)
    if (params.level) nextParams.set("level", params.level)
    if (params.role) nextParams.set("role", params.role)

    redirect(`/checkout/open-play?${nextParams}`)
  }

  if (params.type === "membership") {
    if (params.plan) nextParams.set("plan", params.plan)

    redirect(`/checkout/membership?${nextParams}`)
  }

  if (params.court) nextParams.set("court", params.court)
  if (params.unit) nextParams.set("unit", params.unit)
  if (params.date) nextParams.set("date", params.date)
  if (params.time) nextParams.set("time", params.time)

  redirect(`/checkout/court?${nextParams}`)
}

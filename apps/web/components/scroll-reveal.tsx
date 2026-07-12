"use client"

import * as React from "react"
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react"

import { cn } from "@/lib/utils"

type ScrollRevealProps = Omit<
  HTMLMotionProps<"div">,
  "initial" | "transition" | "viewport" | "whileInView"
> & {
  amount?: number
  delay?: number
  direction?: "left" | "right" | "up" | "down"
  distance?: number
  once?: boolean
}

const revealEase = [0.22, 1, 0.36, 1] as const

function ScrollReveal({
  amount = 0.2,
  children,
  className,
  delay = 0,
  direction = "left",
  distance = 24,
  once = true,
  ...props
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion()
  const initialOffset = {
    down: { y: -distance },
    left: { x: -distance },
    right: { x: distance },
    up: { y: distance },
  }[direction]

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, ...initialOffset }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
      viewport={{ amount, margin: "0px 0px -8% 0px", once }}
      transition={{ delay, duration: 0.7, ease: revealEase }}
      className={cn("will-change-transform", className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export { ScrollReveal }

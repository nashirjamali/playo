"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"

const pendingHashKey = "playo-pending-hash"

function SmoothAnchorScroll() {
  const pathname = usePathname()
  const router = useRouter()

  React.useEffect(() => {
    function handleAnchorClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.altKey ||
        event.ctrlKey ||
        event.shiftKey
      ) {
        return
      }

      const target = event.target as Element | null
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null

      if (!anchor) {
        return
      }

      const href = anchor.getAttribute("href")

      if (!href || href === "#") {
        return
      }

      const url = getUrl(href)

      if (!url || url.origin !== window.location.origin || !url.hash) {
        return
      }

      const currentUrl = new URL(window.location.href)
      const nextPath = `${url.pathname}${url.search}`
      const currentPath = `${currentUrl.pathname}${currentUrl.search}`

      event.preventDefault()

      if (nextPath === currentPath) {
        scrollToHash(url.hash)
        return
      }

      window.sessionStorage.setItem(pendingHashKey, url.hash)
      router.push(nextPath, { scroll: false })
    }

    document.addEventListener("click", handleAnchorClick, true)

    return () => {
      document.removeEventListener("click", handleAnchorClick, true)
    }
  }, [router])

  React.useEffect(() => {
    const pendingHash =
      window.sessionStorage.getItem(pendingHashKey) || window.location.hash

    if (!pendingHash) {
      return
    }

    window.sessionStorage.removeItem(pendingHashKey)
    cleanHashFromUrl()

    let frame = 0
    let animationFrame = 0

    function tryScroll() {
      const didScroll = scrollToHash(pendingHash)

      if (didScroll || frame > 20) {
        return
      }

      frame += 1
      animationFrame = window.requestAnimationFrame(tryScroll)
    }

    animationFrame = window.requestAnimationFrame(tryScroll)

    return () => {
      window.cancelAnimationFrame(animationFrame)
    }
  }, [pathname])

  return null
}

function getUrl(href: string) {
  try {
    return new URL(href, window.location.href)
  } catch {
    return null
  }
}

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.slice(1))
  const element = document.getElementById(id)

  if (!element) {
    return false
  }

  element.scrollIntoView({
    behavior: "smooth",
    block: "start",
  })

  cleanHashFromUrl()

  return true
}

function cleanHashFromUrl() {
  if (!window.location.hash) {
    return
  }

  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${window.location.search}`
  )
}

export { SmoothAnchorScroll }

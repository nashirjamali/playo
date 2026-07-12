import { Geist_Mono, Space_Grotesk } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { SmoothAnchorScroll } from "@/components/smooth-anchor-scroll"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://playo.app"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "PlayO",
  title: {
    default: "PlayO - Court Rental & Open Play Sport Center",
    template: "%s | PlayO",
  },
  description:
    "Book courts, join Open Play sessions, and manage memberships, gym access, private trainers, leagues, and community events in one place.",
  keywords: [
    "court rental",
    "sports club booking",
    "open play booking",
    "gym membership",
    "sport center app",
  ],
  authors: [{ name: "PlayO" }],
  creator: "PlayO",
  publisher: "PlayO",
  category: "Sports",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "PlayO",
    title: "PlayO - Court Rental & Open Play Sport Center",
    description:
      "Book courts, join Open Play clubs, compare memberships, and explore gym or trainer services in one place.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PlayO - Court Rental & Open Play Sport Center",
    description:
      "Book courts, join Open Play clubs, memberships, gym access, trainers, and events.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        "scroll-smooth",
        fontMono.variable,
        "font-sans",
        spaceGrotesk.variable
      )}
    >
      <body>
        <ThemeProvider>
          <SmoothAnchorScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}

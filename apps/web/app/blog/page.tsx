import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { api } from "@/lib/api-client"
import type { BlogPost } from "@playo/shared-types"

export const metadata: Metadata = {
  title: "Blog - PlayO",
  description:
    "Read PlayO articles about court booking, Open Play, memberships, sport communities, and facility operations.",
}

// Posts come from the API, so render this on every request instead of
// pre-rendering it once at build time.
export const dynamic = "force-dynamic"

const navItems = [
  { label: "Home", href: "/" },
  { label: "Courts", href: "/courts" },
  { label: "Open Play", href: "/clubs" },
  { label: "About Us", href: "/about" },
  { label: "Membership", href: "/price" },
  { label: "Blog", href: "/blog" },
]

const menuItems = [
  ...navItems,
  { label: "Featured", href: "#featured" },
  { label: "Articles", href: "#articles" },
  { label: "Topics", href: "#topics" },
  { label: "Contact", href: "/#contact" },
]

const topics = [
  "Court Booking",
  "Open Play",
  "Membership",
  "Operations",
  "Events",
  "Design",
]

export default async function BlogPage() {
  const blogPosts = await api.blogs.list()
  const [featuredPost, ...posts] = blogPosts

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <section className="px-4 pt-28 pb-14 sm:px-6 lg:px-8">
        <SiteHeader navItems={navItems} menuItems={menuItems} tone="light" />
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">Blog</p>
            <h1 className="mt-5 max-w-5xl text-5xl leading-tight tracking-normal text-balance md:text-7xl">
              Ideas for better courts, clubs,{" "}
              <span className="font-semibold">and sport routines.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.08} direction="right">
            <p className="max-w-xl text-lg leading-8 text-muted-foreground">
              Practical notes for teams building sport center websites, booking
              flows, Open Play communities, and membership experiences.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="#articles">
                  Browse Articles
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="featured" className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <FeaturedPost post={featuredPost} />
        </div>
      </section>

      <section id="articles" className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal direction="left">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-lg font-medium text-primary">Latest</p>
                <h2 className="mt-4 max-w-3xl text-4xl leading-tight tracking-normal text-balance md:text-5xl">
                  Read the latest from{" "}
                  <span className="font-semibold">PlayO.</span>
                </h2>
              </div>
              <p className="max-w-md text-muted-foreground">
                Short, useful articles designed to help buyers understand the
                product use case.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <ScrollReveal
                key={post.slug}
                delay={index * 0.04}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <BlogCard post={post} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="topics" className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1fr] lg:items-start">
          <ScrollReveal direction="left">
            <p className="text-lg font-medium text-primary">Topics</p>
            <h2 className="mt-4 max-w-2xl text-4xl leading-tight tracking-normal text-balance md:text-5xl">
              Built around the real decisions players and venue teams make.
            </h2>
          </ScrollReveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {topics.map((topic, index) => (
              <ScrollReveal
                key={topic}
                delay={index * 0.04}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <div className="flex items-center justify-between rounded-3xl bg-background p-5 text-sm font-medium shadow-sm ring-1 ring-foreground/5">
                  {topic}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="mx-auto max-w-7xl rounded-3xl bg-neutral-950 p-8 text-white ring-1 ring-white/10 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-lg font-medium text-primary">Keep moving</p>
                <h2 className="mt-4 max-w-4xl text-4xl leading-tight tracking-normal text-balance md:text-5xl">
                  Turn these ideas into courts, sessions,{" "}
                  <span className="font-semibold">and memberships.</span>
                </h2>
              </div>
              <Button asChild size="lg">
                <Link href="/courts">
                  Explore Courts
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <SiteFooter />
    </main>
  )
}

function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <ScrollReveal direction="up">
      <Card className="grid overflow-hidden p-0 lg:grid-cols-[1.08fr_0.92fr]">
        <Link
          href={`/blog/${post.slug}`}
          className="group relative min-h-[22rem] overflow-hidden lg:min-h-[34rem]"
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/56 via-transparent to-transparent" />
        </Link>

        <div className="flex flex-col justify-between gap-10 p-6 md:p-8 lg:p-10">
          <div>
            <p className="text-lg font-medium text-primary">Featured Article</p>
            <h2 className="mt-5 text-4xl leading-tight tracking-normal text-balance md:text-5xl">
              {post.title}
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              {post.excerpt}
            </p>
          </div>

          <div>
            <BlogMeta post={post} />
            <Button asChild className="mt-8" size="lg">
              <Link href={`/blog/${post.slug}`}>
                Read Article
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    </ScrollReveal>
  )
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Card className="h-full p-0">
      <Link
        href={`/blog/${post.slug}`}
        className="group relative aspect-[4/3] overflow-hidden"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/44 via-transparent to-transparent" />
        <Badge className="absolute top-4 left-4" variant="secondary">
          {post.category}
        </Badge>
      </Link>

      <CardHeader>
        <CardTitle>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </CardTitle>
        <CardDescription>{post.excerpt}</CardDescription>
      </CardHeader>

      <CardFooter className="mt-auto justify-between gap-4">
        <BlogMeta post={post} compact />
        <Button asChild size="icon" variant="secondary">
          <Link href={`/blog/${post.slug}`} aria-label={post.title}>
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

function BlogMeta({
  post,
  compact = false,
}: {
  post: BlogPost
  compact?: boolean
}) {
  return (
    <div
      className={
        compact
          ? "grid gap-1 text-xs text-muted-foreground"
          : "flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"
      }
    >
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays className="size-4" aria-hidden="true" />
        {post.date}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock3 className="size-4" aria-hidden="true" />
        {post.readTime}
      </span>
    </div>
  )
}

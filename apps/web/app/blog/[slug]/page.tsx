import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  UserRound,
} from "lucide-react"

import { ScrollReveal } from "@/components/scroll-reveal"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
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
import { api } from "@/lib/api-client"
import type { BlogPost } from "@playo/shared-types"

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
  { label: "Article", href: "#article" },
  { label: "Takeaways", href: "#takeaways" },
  { label: "Related", href: "#related" },
  { label: "Contact", href: "/#contact" },
]

type BlogDetailPageProps = {
  params: Promise<{
    slug: string
  }>
}

// Posts come from the API, so render this on every request instead of
// pre-rendering it once at build time.
export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await api.blogs.bySlug(slug)

  if (!post) {
    return {
      title: "Article Not Found - PlayO",
    }
  }

  return {
    title: `${post.title} - PlayO Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  }
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params
  const post = await api.blogs.bySlug(slug)

  if (!post) {
    notFound()
  }

  const allPosts = await api.blogs.list()
  const relatedPosts = allPosts
    .filter((relatedPost) => relatedPost.slug !== post.slug)
    .slice(0, 3)

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <BlogHero post={post} />
      <ArticleBody post={post} />
      <RelatedPosts posts={relatedPosts} />
      <SiteFooter />
    </main>
  )
}

function BlogHero({ post }: { post: BlogPost }) {
  return (
    <section className="relative isolate min-h-[82vh] overflow-hidden">
      <Image
        src={post.image}
        alt={post.title}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/78 via-black/48 to-black/16" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-black/34" />
      <SiteHeader navItems={navItems} menuItems={menuItems} />

      <div className="mx-auto flex min-h-[82vh] max-w-7xl items-end px-4 pt-36 pb-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <ScrollReveal amount={0.05} direction="left">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/75 transition-colors hover:text-white"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to blog
            </Link>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.05} direction="left">
            <p className="mt-7 text-lg font-medium text-primary">
              {post.category}
            </p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.1} direction="left">
            <h1 className="mt-5 text-4xl font-normal text-balance text-white sm:text-7xl">
              {post.title}
            </h1>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.15} direction="left">
            <p className="mt-6 max-w-2xl text-base leading-7 text-pretty text-white/82 sm:text-lg">
              {post.excerpt}
            </p>
          </ScrollReveal>
          <ScrollReveal amount={0.05} delay={0.2} direction="left">
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/75">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="size-4" aria-hidden="true" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 className="size-4" aria-hidden="true" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-2">
                <UserRound className="size-4" aria-hidden="true" />
                {post.author}
              </span>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

function ArticleBody({ post }: { post: BlogPost }) {
  return (
    <section id="article" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_20rem] lg:items-start">
        <article className="max-w-3xl">
          <ScrollReveal direction="left">
            <p className="text-xl leading-9 text-muted-foreground">
              {post.intro}
            </p>
          </ScrollReveal>

          <div className="mt-12 grid gap-12">
            {post.sections.map((section, index) => (
              <ScrollReveal
                key={section.heading}
                delay={index * 0.05}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <section>
                  <h2 className="text-3xl leading-tight tracking-normal text-balance md:text-4xl">
                    {section.heading}
                  </h2>
                  <div className="mt-5 grid gap-5 text-lg leading-8 text-muted-foreground">
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              </ScrollReveal>
            ))}
          </div>
        </article>

        <aside className="lg:sticky lg:top-8">
          <ScrollReveal direction="right">
            <Card>
              <CardHeader>
                <CardTitle>Article details</CardTitle>
                <CardDescription>
                  Useful context before sharing or adapting this article.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-medium">{post.category}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted-foreground">Read time</span>
                  <span className="font-medium">{post.readTime}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted-foreground">Author</span>
                  <span className="font-medium">{post.author}</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal
            id="takeaways"
            delay={0.08}
            direction="right"
            className="mt-5"
          >
            <Card>
              <CardHeader>
                <CardTitle>Key takeaways</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3">
                {post.sections.map((section) => (
                  <div key={section.heading} className="flex gap-3 text-sm">
                    <Check className="mt-0.5 size-4 text-primary" />
                    <span className="text-muted-foreground">
                      {section.heading}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </ScrollReveal>
        </aside>
      </div>
    </section>
  )
}

function RelatedPosts({ posts }: { posts: BlogPost[] }) {
  return (
    <section id="related" className="bg-secondary px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal direction="left">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-lg font-medium text-primary">Related</p>
              <h2 className="mt-4 max-w-3xl text-4xl leading-tight tracking-normal text-balance md:text-5xl">
                Keep reading about sport center growth.
              </h2>
            </div>
            <Button asChild size="lg" variant="secondary">
              <Link href="/blog">View All</Link>
            </Button>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((post, index) => (
            <ScrollReveal
              key={post.slug}
              delay={index * 0.05}
              direction={index % 2 === 0 ? "left" : "right"}
            >
              <Card className="h-full p-0">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group relative aspect-[4/3] overflow-hidden"
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/44 via-transparent to-transparent" />
                </Link>
                <CardHeader>
                  <CardTitle>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto">
                  <Button asChild size="lg" variant="secondary">
                    <Link href={`/blog/${post.slug}`}>
                      Read More
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

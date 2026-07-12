import type { Request, Response } from "express"
import type { BlogPost } from "@playo/shared-types"

import { supabase } from "../../lib/supabase.js"
import { HttpError } from "../middleware/error.middleware.js"

const BLOG_SELECT = `*, blog_sections(*)`

type BlogRow = {
  id: string
  title: string
  slug: string
  category: string
  excerpt: string
  date: string
  read_time: string
  author: string
  image: string
  tags: string[]
  intro: string
  blog_sections: {
    heading: string
    body: string[]
    position: number
  }[]
}

function toBlogPost(row: BlogRow): BlogPost {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    excerpt: row.excerpt,
    date: row.date,
    readTime: row.read_time,
    author: row.author,
    image: row.image,
    tags: row.tags ?? [],
    intro: row.intro,
    sections: [...(row.blog_sections ?? [])]
      .sort((a, b) => a.position - b.position)
      .map((s) => ({ heading: s.heading, body: s.body ?? [] })),
  }
}

export async function listBlogs(_req: Request, res: Response) {
  const { data, error } = await supabase.from("blogs").select(BLOG_SELECT)

  if (error) {
    throw new HttpError(500, error.message)
  }

  res.json((data as BlogRow[]).map(toBlogPost))
}

export async function getBlogBySlug(req: Request, res: Response) {
  const { data, error } = await supabase
    .from("blogs")
    .select(BLOG_SELECT)
    .eq("slug", req.params.slug)
    .maybeSingle()

  if (error) {
    throw new HttpError(500, error.message)
  }

  if (!data) {
    throw new HttpError(404, `Article not found: ${req.params.slug}`)
  }

  res.json(toBlogPost(data as BlogRow))
}

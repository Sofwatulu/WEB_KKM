import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getBlogPostBySlug, getAllBlogPosts } from "@/lib/blog-data"
import { CalendarDays, User, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MarkdownRenderer } from "@/components/markdown-renderer"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getAllBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    return { title: "Artikel tidak ditemukan" }
  }

  return {
    title: `${post.title} | Blog KKM Unggulan Sains & Teknologi`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <article className="py-20 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Button
            asChild
            variant="ghost"
            className="mb-8 group hover:bg-accent/10 animate-fade-in-up opacity-0"
            style={{ animationDelay: "0ms", animationFillMode: "forwards" }}
          >
            <Link href="/blog" className="flex items-center gap-2">
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-300" />
              Kembali ke Blog
            </Link>
          </Button>

          <div
            className="relative w-full aspect-video rounded-lg sm:rounded-2xl overflow-hidden mb-6 sm:mb-8 shadow-lg sm:shadow-2xl animate-fade-in-up opacity-0"
            style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
          >
            <Image
              src={post.coverImage || "/placeholder.svg"}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          <h1
            className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-balance text-center animate-fade-in-up opacity-0"
            style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
          >
            {post.title}
          </h1>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-6 sm:mb-8 animate-fade-in-up opacity-0"
            style={{ animationDelay: "300ms", animationFillMode: "forwards" }}
          >
            <div className="flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full bg-secondary text-xs sm:text-sm">
              <CalendarDays size={12} className="sm:w-4 sm:h-4" />
              <span className="whitespace-nowrap">
                {new Date(post.date).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-1 px-2 sm:px-3 py-1 rounded-full bg-secondary text-xs sm:text-sm">
              <User size={12} className="sm:w-4 sm:h-4" />
              <span className="whitespace-nowrap">{post.author}</span>
            </div>
          </div>

          <div
            className="animate-fade-in-up opacity-0"
            style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
          >
            <MarkdownRenderer content={post.content} />
          </div>
        </div>
      </div>
    </article>
  )
}

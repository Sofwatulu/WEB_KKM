import type { Metadata } from "next"
import { getAllBlogPosts } from "@/lib/blog-data"
import BlogSearch from "@/components/blog-search"

export const metadata: Metadata = {
  title: "Blog | KKM Unggulan Fakultatif",
  description: "Artikel dan berita terbaru dari KKM Unggulan Fakultatif Sains dan Teknologi UIN Maulana Malik Ibrahim Malang.",
  keywords: [
    "KKM Unggulan",
    "Fakultatif Sains dan Teknologi",
    "blog",
    "Artikel",
    "Berita",
    "Terravera",
    "Sukodadi"],
}

export default async function BlogPage() {
  const posts = await getAllBlogPosts()

  return (
    <div className="py-20 bg-background min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span
            className="inline-block text-accent font-medium text-sm uppercase tracking-wider animate-fade-in-up opacity-0"
            style={{ animationDelay: "0ms", animationFillMode: "forwards" }}
          >
            Berita dan Artikel
          </span>
          <h1
            className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2 text-balance animate-fade-in-up opacity-0"
            style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
          >
            Blog Unggulan 
          </h1>
          <p
            className="text-muted-foreground mt-4 max-w-2xl mx-auto animate-fade-in-up opacity-0"
            style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
          >
            Program KKM Unggulan Fakultatif Sains dan Teknologi UIN Maulana Malik Ibrahim Malang
          </p>
        </div>

        <div className="mb-12">
          <BlogSearch posts={posts} />
        </div>
      </div>
    </div>
  )
}

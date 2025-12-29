import fs from "fs/promises"
import path from "path"
import matter from "gray-matter"

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  author: string
  coverImage: string
  content: string
}

const blogDir = path.join(process.cwd(), "content", "blog")

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  try {
    const files = await fs.readdir(blogDir)
    const mdFiles = files.filter((file) => file.endsWith(".md"))

    const posts = await Promise.all(
      mdFiles.map(async (file) => {
        const filePath = path.join(blogDir, file)
        const content = await fs.readFile(filePath, "utf-8")
        const { data, content: markdown } = matter(content)

        const slug = path.basename(file, ".md")

        return {
          slug,
          title: data.title || "Untitled",
          excerpt: data.excerpt || "",
          date: data.date || new Date().toISOString().split("T")[0],
          author: data.author || "Tim Website",
          coverImage: data.coverImage || "/main/placeholder.svg",
          content: markdown,
        }
      })
    )

    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  } catch (error) {
    console.error("Error reading blog posts:", error)
    return []
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const filePath = path.join(blogDir, `${slug}.md`)
    const content = await fs.readFile(filePath, "utf-8")
    const { data, content: markdown } = matter(content)

    return {
      slug,
      title: data.title || "Tanpa Judul",
      excerpt: data.excerpt || "",
      date: data.date || new Date().toISOString().split("T")[0],
      author: data.author || "Tim KKM Unggulan Fakultatif",
      coverImage: data.coverImage || "/main/placeholder.svg",
      content: markdown,
    }
  } catch (error) {
    console.error(`Error reading blog post "${slug}":`, error)
    return null
  }
}

export async function getBlogPostsByAuthor(author: string): Promise<BlogPost[]> {
  const posts = await getAllBlogPosts()
  return posts.filter((post) => post.author.toLowerCase() === author.toLowerCase())
}

export async function searchBlogPosts(query: string): Promise<BlogPost[]> {
  const posts = await getAllBlogPosts()
  const lowerQuery = query.toLowerCase()

  return posts.filter(
    (post) =>
      post.title.toLowerCase().includes(lowerQuery) ||
      post.excerpt.toLowerCase().includes(lowerQuery) ||
      post.content.toLowerCase().includes(lowerQuery)
  )
}

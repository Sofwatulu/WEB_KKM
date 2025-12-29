"use client"

import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import rehypeRaw from "rehype-raw"
import type { Components } from "react-markdown"

interface MarkdownRendererProps {
  content: string
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const components: Components = {
    table: ({ children, ...props }) => (
      <div className="overflow-x-auto my-6 rounded-lg border border-border">
        <table {...props} className="min-w-full divide-y divide-border">
          {children}
        </table>
      </div>
    ),
    thead: ({ children, ...props }) => (
      <thead {...props} className="bg-muted">
        {children}
      </thead>
    ),
    th: ({ children, ...props }) => (
      <th {...props} className="px-4 py-3 text-left text-sm font-semibold text-foreground">
        {children}
      </th>
    ),
    td: ({ children, ...props }) => (
      <td {...props} className="px-4 py-3 text-sm text-muted-foreground border-t border-border">
        {children}
      </td>
    ),
    code: ({ className, children, ...props }) => {
      const isInline = !className
      if (isInline) {
        return (
          <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono text-accent" {...props}>
            {children}
          </code>
        )
      }
      return (
        <code className={`${className} block p-4 rounded-lg bg-muted text-sm overflow-x-auto`} {...props}>
          {children}
        </code>
      )
    },
    pre: ({ children, ...props }) => (
      <pre {...props} className="bg-muted rounded-lg overflow-x-auto my-4 border border-border">
        {children}
      </pre>
    ),
    blockquote: ({ children, ...props }) => (
      <blockquote
        {...props}
        className="border-l-4 border-accent pl-4 italic text-muted-foreground my-4 bg-accent/5 py-2 rounded-r-lg"
      >
        {children}
      </blockquote>
    ),
    h1: ({ children, ...props }) => (
      <h1 {...props} className="font-heading text-3xl font-bold text-foreground mt-8 mb-4">
        {children}
      </h1>
    ),
    h2: ({ children, ...props }) => (
      <h2 {...props} className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 {...props} className="font-heading text-xl font-semibold text-foreground mt-6 mb-3">
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p {...props} className="text-muted-foreground leading-relaxed mb-4">
        {children}
      </p>
    ),
    ul: ({ children, ...props }) => (
      <ul {...props} className="list-disc list-inside text-muted-foreground mb-4 space-y-2">
        {children}
      </ul>
    ),
    ol: ({ children, ...props }) => (
      <ol {...props} className="list-decimal list-inside text-muted-foreground mb-4 space-y-2">
        {children}
      </ol>
    ),
    a: ({ children, ...props }) => (
      <a {...props} className="text-accent hover:text-accent/80 underline underline-offset-4 transition-colors">
        {children}
      </a>
    ),
    strong: ({ children, ...props }) => (
      <strong {...props} className="font-semibold text-foreground">
        {children}
      </strong>
    ),
  }

  return (
    <div className="prose-container">
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css" />
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex, rehypeRaw]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

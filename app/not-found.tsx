import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <div className="max-w-md w-full text-center space-y-6">
        {/* 404 Number */}
        <div className="space-y-2">
          <h1 className="text-9xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            404
          </h1>
          <p className="text-2xl font-heading font-bold text-foreground">
            Halaman Tidak Ditemukan
          </p>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <p className="text-muted-foreground text-lg">
            Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
          </p>
          <p className="text-sm text-muted-foreground">
            Kembali ke halaman utama atau jelajahi konten lainnya.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button asChild className="flex-1">
            <Link href="/">Beranda</Link>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link href="/blog">Blog</Link>
          </Button>
        </div>

        {/* Decorative Elements */}
        <div className="pt-8 opacity-10">
          <svg
            className="w-32 h-32 mx-auto"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={0.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

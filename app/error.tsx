"use client"

import Link from "next/link"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <div className="max-w-md w-full text-center space-y-6">
        {/* 500 Number */}
        <div className="space-y-2">
          <h1 className="text-9xl font-bold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
            500
          </h1>
          <p className="text-2xl font-heading font-bold text-foreground">
            Terjadi Kesalahan
          </p>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <p className="text-muted-foreground text-lg">
            Maaf, terjadi kesalahan pada server kami.
          </p>
          <p className="text-sm text-muted-foreground">
            Tim kami sudah diberitahu tentang masalah ini dan sedang mengerjakannya.
          </p>
          {error.digest && (
            <p className="text-xs text-muted-foreground/60 font-mono break-all">
              Error ID: {error.digest}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button onClick={reset} className="flex-1">
            Coba Lagi
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link href="/">Beranda</Link>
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
              d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

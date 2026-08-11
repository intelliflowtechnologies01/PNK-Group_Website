'use client'

import { useEffect } from 'react'
import Link from 'next/link'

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
    <div className="min-h-[70vh] flex items-center justify-center bg-carbon text-white px-6">
      <div className="text-center max-w-xl">
        <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-6">
          Unexpected Error
        </div>
        <h1 className="text-5xl md:text-7xl font-outfit font-light tracking-tighter mb-6">
          Something went<br />
          <span className="font-playfair italic font-medium text-bronze">wrong.</span>
        </h1>
        <p className="text-white/60 text-lg font-light leading-relaxed mb-10">
          An unexpected error occurred. Please try again, or return to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-3 bg-bronze text-white px-8 py-4 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-carbon transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-3 border border-white/20 text-white px-8 py-4 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-carbon transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  )
}

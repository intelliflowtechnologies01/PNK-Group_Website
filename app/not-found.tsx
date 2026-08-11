import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-carbon text-white px-6">
      <div className="text-center max-w-xl">
        <div className="text-bronze text-xs font-bold tracking-[0.4em] uppercase mb-6">
          Error 404
        </div>
        <h1 className="text-6xl md:text-8xl font-outfit font-light tracking-tighter mb-6">
          Page Not<br />
          <span className="font-playfair italic font-medium text-bronze">Found.</span>
        </h1>
        <p className="text-white/60 text-lg font-light leading-relaxed mb-10">
          The page you are looking for may have been moved, deleted, or never existed.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-3 bg-bronze text-white px-8 py-4 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-carbon transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

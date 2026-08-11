'use strict';
'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: '#09131C', color: '#F4F5F6', fontFamily: 'sans-serif' }}>
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', maxWidth: '600px' }}>
            <div style={{ color: '#B38D5C', fontSize: '12px', fontWeight: 700, letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '24px' }}>
              Critical Error
            </div>
            <h1 style={{ fontSize: '48px', fontWeight: 300, letterSpacing: '-0.02em', marginBottom: '24px', lineHeight: 1.1 }}>
              Something went <span style={{ fontStyle: 'italic', color: '#B38D5C' }}>wrong.</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '18px', fontWeight: 300, lineHeight: 1.6, marginBottom: '40px' }}>
              A critical error occurred. Please try again, or return to the homepage.
            </p>
            <button
              onClick={() => reset()}
              style={{
                backgroundColor: '#B38D5C',
                color: '#FFFFFF',
                border: 'none',
                padding: '16px 32px',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              Try Again
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}

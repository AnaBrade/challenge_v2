'use client'

import { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log critical error to monitoring service
    console.error('Critical application error:', error)
  }, [error])

  return (
    <html>
      <body>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          padding: '2rem',
          textAlign: 'center',
          fontFamily: 'system-ui, sans-serif'
        }}>
          <h1 style={{ 
            fontSize: '2rem', 
            marginBottom: '1rem', 
            color: '#e53e3e' 
          }}>
            Critical Error
          </h1>

          <p style={{ 
            fontSize: '1.125rem', 
            marginBottom: '2rem', 
            color: '#4a5568',
            maxWidth: '32rem'
          }}>
            A critical error occurred that prevented the application from loading properly. 
            Please refresh the page or contact support if the problem persists.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button 
              onClick={reset}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#3182ce',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                fontSize: '1rem',
                cursor: 'pointer'
              }}
            >
              Try Again
            </button>

            <button 
              onClick={() => window.location.href = '/'}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: 'transparent',
                color: '#3182ce',
                border: '1px solid #3182ce',
                borderRadius: '0.375rem',
                fontSize: '1rem',
                cursor: 'pointer'
              }}
            >
              Go Home
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
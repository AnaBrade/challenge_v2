'use client'

import dynamic from "next/dynamic";

// A fix to prevent hydration issues with CSS-in-JS
const ClientProviders = dynamic(() => import('@/components/ClientProviders').then(mod => ({ default: mod.ClientProviders })), { 
  ssr: false,
  loading: () => (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: 'Arial, Helvetica, sans-serif',
      fontSize: '16px',
      color: '#666'
    }}>
      Loading...
    </div>
  )
});

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return <ClientProviders>{children}</ClientProviders>;
}
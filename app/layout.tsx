import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Navigation } from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MiMicro - Tu ruta clara, a cualquier hora',
  description: 'Encuentra tu micro en tiempo real. Planifica tu viaje con información actualizada de rutas, paradas y disponibilidad.',
  keywords: 'micro, transporte público, rutas, paradas, tiempo real, movilidad urbana',
  authors: [{ name: 'MiMicro Team' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
            <Navigation />
            <main className="pb-20">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}

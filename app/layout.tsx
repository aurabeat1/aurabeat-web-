/** @type {import('next').Metadata} */
export const metadata = {
  title: 'AuraBeat Web',
  description: 'Premium music player application',
  icons: {
    favicon: '/favicon.ico',
  },
}

'client'

import Link from 'next/link'
import { useState } from 'react'

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-gray-900 text-white border-b border-gray-800 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-3">
            <div className="flex items-center justify-between">
              <Link 
                href="/" 
                className="text-2xl font-bold text-white tracking-wider"
              >
                AuraBeat
              </Link>
              <div className="hidden md:flex items-center gap-8">
                <Link href="/search" className="hover:text-gray-300 transition-colors">
                  Search
                </Link>
                <Link href="/explore" className="hover:text-gray-300 transition-colors">
                  Explore
                </Link>
                <Link href="/library" className="hover:text-gray-300 transition-colors">
                  Library
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <main className="py-8">
          {children}
        </main>
      </body>
    </html>
  )
}
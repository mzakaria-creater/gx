import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/Sidebar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'P2P Developer Portal',
  description: 'Manage your P2P payment APIs, analytics, and webhooks',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#080b12] text-white antialiased`}>
        <Sidebar />
        <div className="lg:pl-64 min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  )
}

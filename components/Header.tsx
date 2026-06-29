'use client'

import { useState } from 'react'
import { Menu, Bell, Search } from 'lucide-react'
import Sidebar from './Sidebar'

interface HeaderProps { title: string }

export default function Header({ title }: HeaderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <>
      <Sidebar mobile open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <header className="sticky top-0 z-20 flex items-center gap-4 px-4 sm:px-6 h-14 bg-[#080b12]/90 backdrop-blur border-b border-white/10">
        <button
          className="lg:hidden p-1.5 rounded-md text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-sm font-semibold text-white flex-1 lg:flex-none">{title}</h1>
        <div className="ml-auto flex items-center gap-2">
          <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/40 text-xs hover:bg-white/10 transition-colors">
            <Search size={13} />
            <span>Search…</span>
            <kbd className="ml-1 text-[10px] bg-white/10 px-1 rounded">⌘K</kbd>
          </button>
          <button className="relative p-1.5 rounded-md text-white/60 hover:text-white hover:bg-white/10 transition-colors">
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-brand-500 rounded-full" />
          </button>
        </div>
      </header>
    </>
  )
}

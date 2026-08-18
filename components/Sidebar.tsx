'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, ArrowLeftRight, KeyRound, BarChart3, Settings, Webhook, Users, HelpCircle, Zap, X, ShieldAlert } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Dashboard',    href: '/dashboard',    icon: LayoutDashboard },
  { label: 'Transactions', href: '/transactions', icon: ArrowLeftRight  },
  { label: 'Analytics',   href: '/analytics',    icon: BarChart3       },
  { label: 'Mismatches',  href: '/mismatches',   icon: ShieldAlert     },
  { label: 'API Keys',    href: '/api-keys',     icon: KeyRound        },
  { label: 'Webhooks',    href: '/webhooks',     icon: Webhook         },
  { label: 'Team',        href: '/team',         icon: Users           },
]

const bottomItems = [
  { label: 'Settings', href: '/settings', icon: Settings  },
  { label: 'Help',     href: '/help',     icon: HelpCircle },
]

interface SidebarProps {
  open?: boolean
  onClose?: () => void
  mobile?: boolean
}

export default function Sidebar({ open, onClose, mobile }: SidebarProps) {
  const pathname = usePathname()

  const content = (
    <div className="flex flex-col h-full bg-[#0f1117] text-white w-64">
      <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <span className="font-semibold text-base tracking-tight">P2P Portal</span>
        </Link>
        {mobile && (
          <button onClick={onClose} className="p-1.5 rounded-md hover:bg-white/10 transition-colors" aria-label="Close sidebar">
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto scrollbar-thin">
        <p className="px-3 pb-2 text-[10px] uppercase tracking-widest text-white/40 font-medium">Main</p>
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link key={href} href={href} onClick={mobile ? onClose : undefined}
              className={cn('flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                active ? 'bg-brand-600 text-white shadow-lg' : 'text-white/60 hover:bg-white/[0.08] hover:text-white')}>
              <Icon size={17} className="shrink-0" />{label}
            </Link>
          )
        })}
      </nav>

      <div className="px-3 py-4 border-t border-white/10 space-y-0.5">
        {bottomItems.map(({ label, href, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link key={href} href={href} onClick={mobile ? onClose : undefined}
              className={cn('flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                active ? 'bg-brand-600 text-white' : 'text-white/60 hover:bg-white/[0.08] hover:text-white')}>
              <Icon size={17} className="shrink-0" />{label}
            </Link>
          )
        })}
        <div className="flex items-center gap-3 px-3 py-2.5 mt-2">
          <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center text-xs font-bold shrink-0">D</div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-white truncate">Dev Account</p>
            <p className="text-[10px] text-white/40 truncate">Sandbox mode</p>
          </div>
        </div>
      </div>
    </div>
  )

  if (mobile) {
    return (
      <>
        <div className={cn('fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden',
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none')} onClick={onClose} />
        <div className={cn('fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out lg:hidden',
          open ? 'translate-x-0' : '-translate-x-full')}>
          {content}
        </div>
      </>
    )
  }

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:z-30 border-r border-white/10">
      {content}
    </aside>
  )
}

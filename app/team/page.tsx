import Header from '@/components/Header'
import { Users, UserPlus, Crown, ShieldCheck, Eye } from 'lucide-react'

const MEMBERS = [
  { name: 'Zakaria M.',    email: 'zakaria@company.com', role: 'Owner',  avatar: 'Z', joined: '2026-01-10' },
  { name: 'Sara K.',       email: 'sara@company.com',    role: 'Admin',  avatar: 'S', joined: '2026-02-01' },
  { name: 'Mohammed A.',   email: 'mo@company.com',      role: 'Dev',    avatar: 'M', joined: '2026-03-15' },
  { name: 'Fatima N.',     email: 'fatima@company.com',  role: 'Viewer', avatar: 'F', joined: '2026-04-20' },
]

const ROLE_STYLES: Record<string, string> = {
  Owner:  'bg-amber-500/15 text-amber-400',
  Admin:  'bg-purple-500/15 text-purple-400',
  Dev:    'bg-brand-500/15 text-brand-400',
  Viewer: 'bg-white/10 text-white/50',
}

const ROLE_ICONS: Record<string, React.ReactNode> = {
  Owner:  <Crown size={10} />,
  Admin:  <ShieldCheck size={10} />,
  Dev:    <Users size={10} />,
  Viewer: <Eye size={10} />,
}

export default function TeamPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header title="Team" />
      <main className="flex-1 px-4 sm:px-6 py-6">
        <div className="bg-white/3 border border-white/8 rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-white/8">
            <p className="text-sm font-medium text-white">Members ({MEMBERS.length})</p>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-600 text-white text-xs font-medium hover:bg-brand-500 transition-colors">
              <UserPlus size={13} /> Invite
            </button>
          </div>
          <div className="divide-y divide-white/5">
            {MEMBERS.map(m => (
              <div key={m.email} className="flex items-center gap-4 px-4 sm:px-5 py-4 hover:bg-white/2 transition-colors">
                <div className="w-9 h-9 rounded-full bg-brand-600/80 flex items-center justify-center text-sm font-bold text-white shrink-0">
                  {m.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">{m.name}</p>
                  <p className="text-xs text-white/40 truncate">{m.email}</p>
                </div>
                <span className={`hidden sm:block text-xs text-white/30`}>Joined {m.joined}</span>
                <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${ROLE_STYLES[m.role]}`}>
                  {ROLE_ICONS[m.role]} {m.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

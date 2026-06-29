import Header from '@/components/Header'
import { ExternalLink, MessageSquare, FileText, Zap } from 'lucide-react'

const DOCS = [
  { title: 'Quick Start',        desc: 'Integrate our API in under 10 minutes',          icon: Zap },
  { title: 'API Reference',      desc: 'Full reference for all endpoints and parameters', icon: FileText },
  { title: 'Webhook Guide',      desc: 'Handle real-time payment events',                icon: MessageSquare },
]

export default function HelpPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header title="Help & Docs" />
      <main className="flex-1 px-4 sm:px-6 py-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {DOCS.map(({ title, desc, icon: Icon }) => (
            <div key={title} className="bg-white/3 border border-white/8 rounded-xl p-5 hover:border-brand-500/40 transition-colors cursor-pointer group">
              <div className="w-10 h-10 rounded-lg bg-brand-600/20 flex items-center justify-center mb-4 group-hover:bg-brand-600/30 transition-colors">
                <Icon size={18} className="text-brand-400" />
              </div>
              <p className="text-sm font-semibold text-white mb-1">{title}</p>
              <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
              <div className="flex items-center gap-1 mt-3 text-xs text-brand-400 opacity-0 group-hover:opacity-100 transition-opacity">
                Read more <ExternalLink size={11} />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white/3 border border-white/8 rounded-xl p-5">
          <p className="text-sm font-semibold text-white mb-3">Contact Support</p>
          <p className="text-xs text-white/40 mb-4">Our team is available Sunday – Thursday, 9am – 6pm (Riyadh time).</p>
          <textarea
            rows={4}
            placeholder="Describe your issue…"
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-brand-500/50 transition-colors resize-none"
          />
          <button className="mt-3 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-500 transition-colors">
            Send Message
          </button>
        </div>
      </main>
    </div>
  )
}

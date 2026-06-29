import Header from '@/components/Header'

export default function SettingsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header title="Settings" />
      <main className="flex-1 px-4 sm:px-6 py-6 space-y-5">
        <div className="bg-white/3 border border-white/8 rounded-xl p-5 space-y-5">
          <p className="text-sm font-semibold text-white border-b border-white/8 pb-4">Account</p>
          {[
            { label: 'Company Name',   value: 'P2P Technologies Ltd.' },
            { label: 'Business Email', value: 'admin@p2p-tech.com' },
            { label: 'Time Zone',      value: 'Asia/Riyadh (UTC+3)' },
            { label: 'Currency',       value: 'USD' },
          ].map(({ label, value }) => (
            <div key={label} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <label className="text-xs text-white/40 sm:w-40 shrink-0">{label}</label>
              <input
                defaultValue={value}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500/50 transition-colors"
              />
            </div>
          ))}
          <div className="pt-2">
            <button className="px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-500 transition-colors">
              Save Changes
            </button>
          </div>
        </div>

        <div className="bg-white/3 border border-white/8 rounded-xl p-5 space-y-4">
          <p className="text-sm font-semibold text-white border-b border-white/8 pb-4">Notifications</p>
          {[
            { label: 'Failed payments',    desc: 'Get alerted when a payment fails' },
            { label: 'Webhook errors',     desc: 'Get alerted on webhook delivery failures' },
            { label: 'Weekly summary',     desc: 'Receive a weekly volume summary email' },
            { label: 'New team member',    desc: 'Get notified when someone joins the team' },
          ].map(({ label, desc }) => (
            <div key={label} className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-white">{label}</p>
                <p className="text-xs text-white/40 mt-0.5">{desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-9 h-5 bg-white/10 peer-checked:bg-brand-600 rounded-full peer transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
              </label>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

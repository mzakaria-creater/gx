import Header from '@/components/Header'
import DashboardClient from './DashboardClient'

export default function DashboardPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header title="Dashboard" />
      <main className="flex-1 px-4 sm:px-6 py-6">
        <DashboardClient />
      </main>
    </div>
  )
}

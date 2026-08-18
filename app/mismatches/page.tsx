import Header from '@/components/Header'
import MismatchClient from './MismatchClient'

export const metadata = { title: 'Mismatch Detector – P2P Portal' }

export default function MismatchesPage() {
  return (
    <main className="flex-1 flex flex-col min-h-0">
      <Header title="Mismatch Detector" />
      <div className="flex-1 px-4 sm:px-6 py-6">
        <MismatchClient />
      </div>
    </main>
  )
}

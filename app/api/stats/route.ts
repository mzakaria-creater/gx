import { NextResponse } from 'next/server'

function rand(min: number, max: number) { return Math.random() * (max - min) + min }
function randInt(min: number, max: number) { return Math.floor(rand(min, max)) }

export async function GET() {
  const volume = rand(120000, 185000)
  const prevVolume = rand(100000, 165000)
  const volumeChange = ((volume - prevVolume) / prevVolume) * 100
  const txCount = randInt(1400, 1900)
  const prevTx = randInt(1200, 1700)
  const txChange = ((txCount - prevTx) / prevTx) * 100

  return NextResponse.json({
    volume: parseFloat(volume.toFixed(2)),
    volumeChange: parseFloat(volumeChange.toFixed(2)),
    txCount,
    txChange: parseFloat(txChange.toFixed(2)),
    successRate: parseFloat(rand(97.2, 99.8).toFixed(2)),
    avgLatency: parseFloat(rand(180, 420).toFixed(0)),
    activeAPIs: randInt(3, 8),
    webhooksFired: randInt(80, 200),
    timestamp: new Date().toISOString(),
  })
}

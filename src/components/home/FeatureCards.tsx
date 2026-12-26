import { ClipboardCheck, Layers, Save } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Feature {
  icon: LucideIcon
  title: string
  caption: string
}

const FEATURES: Feature[] = [
  {
    icon: Layers,
    title: '8 Bagian Bertahap',
    caption: 'Belajar pelan-pelan dari paling dasar.',
  },
  {
    icon: ClipboardCheck,
    title: 'Langsung Latihan',
    caption: 'Tiap materi ada soal cek paham otomatis.',
  },
  {
    icon: Save,
    title: 'Progres Tersimpan',
    caption: 'Bisa lanjut kapan saja dari materi terakhir.',
  },
]

/** 3 kartu putih yang menumpang setengah di batas bawah hero. */
export default function FeatureCards() {
  return (
    <div className="relative z-10 mx-auto -mt-16 grid max-w-5xl gap-4 px-4 sm:-mt-20 sm:grid-cols-3 sm:px-6">
      {FEATURES.map(({ icon: Icon, title, caption }) => (
        <div
          key={title}
          className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 shadow-[0_10px_30px_-12px_rgba(30,41,59,0.25)]"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-soft text-blue-ink">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-ink">{title}</h3>
            <p className="mt-1 text-sm leading-snug text-ink-muted">
              {caption}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

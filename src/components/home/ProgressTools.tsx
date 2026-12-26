import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  CheckCircle2,
  ChevronDown,
  Download,
  RotateCcw,
  Save,
  Upload,
} from 'lucide-react'
import {
  countCompletedLessons,
  totalLessons,
} from '../../data/sections/catalog'
import { progressStore, useProgress } from '../../hooks/useProgress'

interface BackupMessage {
  tone: 'ok' | 'error'
  text: string
}

/**
 * Panel lipat untuk cadangan progres dan reset.
 * Ditaruh di Beranda (dekat bar progres), bukan di halaman Ringkasan Sintaks.
 */
export default function ProgressTools() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState<BackupMessage | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { completed } = useProgress()
  const doneCount = countCompletedLessons(completed)

  const exportBackup = () => {
    const blob = new Blob([progressStore.exportJSON()], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'belajar-cpp-progres.json'
    link.click()
    URL.revokeObjectURL(url)
    setMessage({ tone: 'ok', text: 'Cadangan progres berhasil diunduh.' })
  }

  const onImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const text = await file.text()
    const ok = progressStore.importJSON(text)
    setMessage(
      ok
        ? { tone: 'ok', text: 'Cadangan berhasil dimuat ke progres kamu.' }
        : { tone: 'error', text: 'File cadangan tidak valid, progres tidak diubah.' },
    )
    event.target.value = ''
  }

  const resetProgress = () => {
    const sure = window.confirm(
      'Reset semua progres belajar? Materi yang sudah selesai akan hilang.',
    )
    if (!sure) return
    progressStore.reset()
    setMessage({ tone: 'ok', text: 'Progres sudah dikosongkan.' })
  }

  return (
    <section
      aria-label="Cadangan progres"
      className="mt-5 rounded-2xl border border-line bg-surface p-4 shadow-[0_8px_24px_-14px_rgba(30,41,59,0.28)]"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className="min-w-0">
          <span className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Save className="h-4 w-4 shrink-0 text-blue-ink" aria-hidden="true" />
            Cadangan &amp; Reset Progres
          </span>
          <span className="mt-0.5 block text-xs text-ink-muted">
            Progres tersimpan: {doneCount} dari {totalLessons} materi selesai.
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="mt-3 border-t border-line pt-3">
          <p className="text-xs leading-snug text-ink-muted">
            Progres cuma ada di browser ini. Unduh cadangan kalau mau pindah
            perangkat, lalu muat di perangkat baru.
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={exportBackup}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:bg-accent-hover"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Unduh Cadangan
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-soft px-3.5 py-2 text-xs font-semibold text-blue-ink transition-colors hover:bg-blue-soft/70"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Muat Cadangan
            </button>

            <button
              type="button"
              onClick={resetProgress}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-soft px-3.5 py-2 text-xs font-semibold text-orange-deep transition-colors hover:bg-orange-soft/70"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Progres
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={onImportFile}
              className="hidden"
              aria-label="Pilih file cadangan JSON"
            />
          </div>

          {message && (
            <p
              role="status"
              className={`mt-2.5 inline-flex items-center gap-1.5 text-xs ${
                message.tone === 'ok' ? 'text-blue-ink' : 'text-orange-deep'
              }`}
            >
              {message.tone === 'ok' && (
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {message.text}
            </p>
          )}
        </div>
      )}
    </section>
  )
}

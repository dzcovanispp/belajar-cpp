import { useMemo, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import {
  CheckCircle2,
  Download,
  FileCode2,
  RotateCcw,
  Save,
  Search,
  Upload,
  X,
} from 'lucide-react'
import Container from '../components/layout/Container'
import CodeBlock from '../components/lesson/CodeBlock'
import { cheatSheet } from '../data/cheatsheet'
import {
  countCompletedLessons,
  sections,
  totalLessons,
} from '../data/sections/catalog'
import { progressStore, useProgress } from '../hooks/useProgress'

interface BackupMessage {
  tone: 'ok' | 'error'
  text: string
}

export default function CheatSheetPage() {
  const [query, setQuery] = useState('')
  const [backupMessage, setBackupMessage] = useState<BackupMessage | null>(
    null,
  )
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { completed } = useProgress()

  const doneCount = countCompletedLessons(completed)

  // Judul bagian diambil dari katalog (satu sumber), bukan ditulis ulang di data contekan.
  const groups = useMemo(
    () =>
      cheatSheet
        .map((group) => ({
          ...group,
          title:
            sections.find((section) => section.id === group.sectionId)?.title ??
            `Bagian ${group.sectionId}`,
        }))
        .sort((a, b) => a.sectionId - b.sectionId),
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return groups
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.code.toLowerCase().includes(q) ||
            item.note.toLowerCase().includes(q),
        ),
      }))
      .filter((group) => group.items.length > 0)
  }, [groups, query])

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
    setBackupMessage({ tone: 'ok', text: 'Cadangan progres berhasil diunduh.' })
  }

  const onImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    const text = await file.text()
    const ok = progressStore.importJSON(text)
    setBackupMessage(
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
    setBackupMessage({ tone: 'ok', text: 'Progres sudah dikosongkan.' })
  }

  return (
    <Container className="py-8">
      {/* Judul + kotak cari */}
      <div className="rounded-2xl border border-line bg-surface p-5 shadow-[0_8px_24px_-14px_rgba(30,41,59,0.28)]">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-soft text-blue-ink">
            <FileCode2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-ink">Ringkasan Sintaks</h1>
            <p className="mt-1 text-sm text-ink-muted">
              Contekan cepat C++ per bagian. Ketik kata seperti cout atau int
              untuk mencari.
            </p>
          </div>
        </div>

        <div className="relative mt-4">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setQuery('')
            }}
            placeholder="Cari sintaks, misal: cout, const, getline..."
            aria-label="Cari sintaks"
            className="w-full rounded-xl border border-line bg-page py-2.5 pl-9 pr-9 text-sm text-ink outline-none transition-colors focus:border-accent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1 text-ink-muted transition-colors hover:bg-blue-soft hover:text-blue-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Daftar contekan per bagian */}
      {filtered.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-line bg-surface p-6 text-center text-sm text-ink-muted">
          Belum ada sintaks yang cocok. Coba kata lain.
        </div>
      ) : (
        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          {filtered.map((group) => (
            <section key={group.sectionId} aria-label={group.title}>
              <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-soft text-xs font-bold text-blue-ink">
                  {group.sectionId}
                </span>
                Bagian {group.sectionId}: {group.title}
              </h2>

              <div className="mt-3 grid gap-3">
                {group.items.map((item) => (
                  <div
                    key={item.code}
                    className="min-w-0 rounded-2xl border border-line bg-surface p-3 shadow-[0_8px_24px_-14px_rgba(30,41,59,0.28)]"
                  >
                    <CodeBlock code={item.code} hideHeader />
                    <p className="mt-2 px-1 text-sm leading-snug text-ink-muted">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Cadangan progres */}
      <section
        aria-label="Cadangan progres"
        className="mt-8 rounded-2xl border border-line bg-surface p-5"
      >
        <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
          <Save className="h-4 w-4 text-blue-ink" aria-hidden="true" />
          Cadangan Progres
        </h2>
        <p className="mt-1 text-sm text-ink-muted">
          Progres tersimpan: {doneCount} dari {totalLessons} materi selesai.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportBackup}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-hover"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Simpan Cadangan (Unduh JSON)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-soft px-4 py-2.5 text-sm font-semibold text-blue-ink transition-colors hover:bg-blue-soft/70"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Muat Cadangan (Impor JSON)
          </button>

          <button
            type="button"
            onClick={resetProgress}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-soft px-4 py-2.5 text-sm font-semibold text-orange-deep transition-colors hover:bg-orange-soft/70"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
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

        {backupMessage && (
          <p
            role="status"
            className={`mt-3 inline-flex items-center gap-2 text-sm ${
              backupMessage.tone === 'ok' ? 'text-blue-ink' : 'text-orange-deep'
            }`}
          >
            {backupMessage.tone === 'ok' && (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            )}
            {backupMessage.text}
          </p>
        )}
      </section>
    </Container>
  )
}

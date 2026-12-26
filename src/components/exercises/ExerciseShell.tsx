import type { ReactNode } from 'react'
import { CheckCircle2, Eye, Lightbulb, RotateCcw, XCircle } from 'lucide-react'
import type { ExerciseStatus } from './useExerciseFlow'

interface ExerciseShellProps {
  instruction: string
  kindLabel: string
  status: ExerciseStatus
  hintStep: 0 | 1 | 2
  hint: string
  explanation: string
  canCheck: boolean
  onCheck: () => void
  onHint: () => void
  onReset?: () => void
  children: ReactNode
}

/** Kerangka tampilan semua jenis latihan: instruksi, isi, tombol, umpan balik. */
export default function ExerciseShell({
  instruction,
  kindLabel,
  status,
  hintStep,
  hint,
  explanation,
  canCheck,
  onCheck,
  onHint,
  onReset,
  children,
}: ExerciseShellProps) {
  const solved = status === 'correct' || status === 'revealed'

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-blue-ink">
        {kindLabel}
      </p>
      <p className="mt-1.5 text-[15px] leading-relaxed text-ink">
        {instruction}
      </p>

      <div className="mt-4">{children}</div>

      {/* Tombol aksi */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onCheck}
          disabled={
            !canCheck || status === 'revealed' || status === 'correct'
          }
          className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cek Jawaban
        </button>

        {(status === 'idle' || status === 'wrong' || hintStep === 1) && (
          <button
            type="button"
            onClick={onHint}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-soft px-3.5 py-2 text-sm font-medium text-blue-ink transition-colors hover:bg-blue-soft/70"
          >
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            {hintStep === 0 ? 'Minta Petunjuk' : 'Lihat Jawaban'}
          </button>
        )}

        {solved && onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-blue-soft hover:text-blue-ink"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Coba Lagi
          </button>
        )}
      </div>

      {/* Petunjuk bertahap */}
      {hintStep >= 1 && status !== 'correct' && (
        <div className="mt-3 flex gap-2 rounded-xl bg-blue-soft px-3 py-2.5 text-sm text-blue-ink">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="leading-relaxed">{hint}</p>
        </div>
      )}

      {hintStep === 2 && status !== 'correct' && (
        <div className="mt-2 flex gap-2 rounded-xl bg-orange-soft px-3 py-2.5 text-sm text-orange-deep">
          <Eye className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="leading-relaxed">
            Jawaban sudah ditampilkan. Baca pelan-pelan, lalu tekan Coba
            Lagi.
          </p>
        </div>
      )}

      {/* Umpan balik */}
      {status === 'correct' && (
        <div className="mt-3 flex gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-sm text-emerald-700">
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            <span className="font-semibold">Tepat! </span>
            {explanation}
          </p>
        </div>
      )}

      {status === 'wrong' && (
        <div className="mt-3 flex gap-2 rounded-xl bg-orange-soft px-3 py-2.5 text-sm text-orange-deep">
          <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="leading-relaxed">
            <span className="font-semibold">Belum tepat. </span>
            {explanation}
          </p>
        </div>
      )}

      {status === 'revealed' && (
        <div className="mt-3 rounded-xl bg-blue-soft px-3 py-2.5 text-sm text-blue-ink">
          <p className="leading-relaxed">{explanation}</p>
        </div>
      )}
    </div>
  )
}

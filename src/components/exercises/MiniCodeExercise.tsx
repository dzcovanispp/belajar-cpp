import { useState } from 'react'
import type { MiniCodeExercise } from '../../types/curriculum'
import ExerciseShell from './ExerciseShell'
import { compactCode, matchesPattern } from './helpers'
import { useExerciseFlow } from './useExerciseFlow'

interface Props {
  exercise: MiniCodeExercise
  onSolved?: () => void
}

/** Tulis Kode Singkat: tulis 3-8 baris lalu dicek otomatis. */
export default function MiniCodeExerciseView({ exercise, onSolved }: Props) {
  const [answer, setAnswer] = useState('')
  const [failedRule, setFailedRule] = useState<string | null>(null)

  const evaluate = (): boolean => {
    const code = answer.trim()
    if (code === '') return false

    // Aturan regex (kalau ada) dicek satu per satu.
    if (exercise.checks && exercise.checks.length > 0) {
      for (const rule of exercise.checks) {
        if (!matchesPattern(code, rule.pattern, rule.flags ?? 'm')) {
          setFailedRule(rule.label)
          return false
        }
      }
    }

    // Jawaban dianggap benar kalau lulus semua aturan, ATAU sama dengan contoh jawaban.
    if (exercise.checks && exercise.checks.length > 0) {
      setFailedRule(null)
      return true
    }
    return compactCode(code) === compactCode(exercise.sampleAnswer)
  }

  const flow = useExerciseFlow(evaluate)

  const check = () => {
    if (flow.check()) onSolved?.()
  }

  return (
    <ExerciseShell
      kindLabel="Tulis Kode Singkat"
      instruction={exercise.instruction}
      status={flow.status}
      hintStep={flow.hintStep}
      hint={exercise.hint}
      explanation={exercise.explanation}
      canCheck={answer.trim() !== ''}
      onCheck={check}
      onHint={flow.askHint}
      onReset={() => {
        setAnswer('')
        setFailedRule(null)
        flow.reset()
      }}
    >
      <ul className="grid gap-1.5">
        {exercise.requirements.map((req) => (
          <li
            key={req}
            className="flex items-start gap-2 rounded-xl bg-blue-soft px-3 py-2 text-sm text-blue-ink"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-ink" />
            <span className="leading-relaxed">{req}</span>
          </li>
        ))}
      </ul>

      <label className="mt-3 block text-xs font-medium text-ink-muted">
        Kode kamu
      </label>
      <textarea
        value={answer}
        onChange={(event) => {
          setAnswer(event.target.value)
          setFailedRule(null)
        }}
        onKeyDown={(event) => {
          if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') check()
        }}
        rows={6}
        spellCheck={false}
        aria-label="Kode jawaban"
        className="mt-1.5 w-full resize-y rounded-xl border border-line bg-page px-3 py-2 font-mono text-[13px] leading-6 text-ink outline-none transition-colors focus:border-accent"
      />
      <p className="mt-1 text-[11px] text-ink-muted">
        Tekan Ctrl + Enter untuk cek cepat.
      </p>

      {flow.status === 'wrong' && failedRule && (
        <p className="mt-2 text-xs text-orange-ink">
          Aturan yang belum terpenuhi: {failedRule}
        </p>
      )}

      {flow.status === 'revealed' && (
        <div className="mt-3 overflow-hidden rounded-2xl bg-code p-4 font-mono text-[13px] leading-6">
          <p className="mb-2 font-sans text-[11px] font-medium text-white/50">
            Contoh jawaban benar
          </p>
          <pre className="whitespace-pre-wrap text-white/90">
            {exercise.sampleAnswer}
          </pre>
        </div>
      )}
    </ExerciseShell>
  )
}

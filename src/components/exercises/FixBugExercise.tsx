import { useEffect, useState } from 'react'
import type { FixBugExercise } from '../../types/curriculum'
import ExerciseShell from './ExerciseShell'
import { compactCode } from './helpers'
import { useExerciseFlow } from './useExerciseFlow'

interface Props {
  exercise: FixBugExercise
  onSolved?: () => void
}

/** Perbaiki Error: betulkan kode ke kotak jawaban lalu cek. */
export default function FixBugExerciseView({ exercise, onSolved }: Props) {
  const [answer, setAnswer] = useState(exercise.buggyCode)

  const flow = useExerciseFlow(
    () => compactCode(answer) === compactCode(exercise.solution),
  )

  // "Lihat Jawaban" mengisi kotak dengan jawaban benar.
  useEffect(() => {
    if (flow.hintStep === 2) setAnswer(exercise.solution)
  }, [flow.hintStep, exercise.solution])

  const check = () => {
    if (flow.check()) onSolved?.()
  }

  return (
    <ExerciseShell
      kindLabel="Perbaiki Error"
      instruction={exercise.instruction}
      status={flow.status}
      hintStep={flow.hintStep}
      hint={exercise.hint}
      explanation={exercise.explanation}
      canCheck={answer.trim() !== ''}
      onCheck={check}
      onHint={flow.askHint}
      onReset={() => {
        setAnswer(exercise.buggyCode)
        flow.reset()
      }}
    >
      <div className="overflow-hidden rounded-2xl bg-code p-4 font-mono text-[13px] leading-7">
        <p className="mb-2 text-[11px] font-sans font-medium text-white/50">
          Kode yang salah
        </p>
        <pre className="whitespace-pre-wrap text-white/90">
          {exercise.buggyCode}
        </pre>
      </div>

      <label className="mt-3 block text-xs font-medium text-ink-muted">
        Tulis kode yang sudah benar di sini
      </label>
      <textarea
        value={answer}
        onChange={(event) => setAnswer(event.target.value)}
        onKeyDown={(event) => {
          if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') check()
        }}
        rows={4}
        spellCheck={false}
        aria-label="Jawaban kode yang sudah diperbaiki"
        className="mt-1.5 w-full resize-y rounded-xl border border-line bg-page px-3 py-2 font-mono text-[13px] leading-6 text-ink outline-none transition-colors focus:border-accent"
      />
      <p className="mt-1 text-[11px] text-ink-muted">
        Tekan Ctrl + Enter untuk cek cepat.
      </p>
    </ExerciseShell>
  )
}

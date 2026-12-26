import { useEffect, useState } from 'react'
import type { PredictOutputExercise } from '../../types/curriculum'
import CodeBlock from '../lesson/CodeBlock'
import ExerciseShell from './ExerciseShell'
import { normalizeText } from './helpers'
import { useExerciseFlow } from './useExerciseFlow'

interface Props {
  exercise: PredictOutputExercise
  onSolved?: () => void
}

/** Tebak Output: pilih jawaban (atau ketik) lalu cek. */
export default function PredictOutputExerciseView({
  exercise,
  onSolved,
}: Props) {
  const [choice, setChoice] = useState('')
  const [typed, setTyped] = useState('')

  const isCorrect = () => {
    const answer = normalizeText(exercise.answer)
    const choiceOk = normalizeText(choice) === answer
    const typedOk =
      Boolean(exercise.acceptTyped) && normalizeText(typed) === answer
    return choiceOk || typedOk
  }

  const flow = useExerciseFlow(isCorrect)
  const revealed = flow.status === 'revealed'
  const answerText = normalizeText(exercise.answer)

  // "Lihat Jawaban": khusus soal ketik, kotak isian langsung diisi jawaban benar.
  useEffect(() => {
    if (flow.hintStep === 2 && exercise.acceptTyped && !exercise.options?.length) {
      setTyped(exercise.answer)
    }
  }, [flow.hintStep, exercise.acceptTyped, exercise.options, exercise.answer])

  const check = () => {
    if (flow.check()) onSolved?.()
  }

  return (
    <ExerciseShell
      kindLabel="Tebak Output"
      instruction={exercise.instruction}
      status={flow.status}
      hintStep={flow.hintStep}
      hint={exercise.hint}
      explanation={exercise.explanation}
      canCheck={normalizeText(choice) !== '' || normalizeText(typed) !== ''}
      onCheck={check}
      onHint={flow.askHint}
      onReset={() => {
        setChoice('')
        setTyped('')
        flow.reset()
      }}
    >
      <CodeBlock code={exercise.code} label="Kode" />

      {exercise.options && exercise.options.length > 0 && (
        <>
          <div className="mt-3 grid gap-2">
            {exercise.options.map((option) => {
              const isAnswerOption = normalizeText(option) === answerText
              return (
                <label
                  key={option}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-sm transition-colors ${
                    revealed && isAnswerOption
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : choice === option
                        ? 'border-accent bg-orange-soft text-orange-deep'
                        : 'border-line text-ink hover:border-blue-soft hover:bg-blue-soft/40'
                  } ${revealed ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <input
                    type="radio"
                    name={exercise.id}
                    value={option}
                    checked={choice === option}
                    disabled={revealed}
                    onChange={() => setChoice(option)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && choice !== '') {
                        event.preventDefault()
                        check()
                      }
                    }}
                    className="accent-accent"
                  />
                  <span className="font-mono">{option}</span>
                  {revealed && isAnswerOption && (
                    <span className="ml-auto text-[11px] font-semibold">
                      Jawaban benar
                    </span>
                  )}
                </label>
              )
            })}
          </div>
          {!revealed && (
            <p className="mt-1 text-[11px] text-ink-muted">
              Pilih pakai panah atas/bawah atau klik, lalu Enter untuk cek.
            </p>
          )}
        </>
      )}

      {exercise.acceptTyped && (
        <input
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') check()
          }}
          disabled={revealed}
          placeholder="Ketik hasil output di sini"
          aria-label="Jawaban tulisan"
          className="mt-3 w-full rounded-xl border border-line bg-page px-3 py-2 font-mono text-sm text-ink outline-none transition-colors focus:border-accent disabled:opacity-70"
        />
      )}
    </ExerciseShell>
  )
}

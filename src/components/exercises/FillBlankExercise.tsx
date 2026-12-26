import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { FillBlankExercise } from '../../types/curriculum'
import ExerciseShell from './ExerciseShell'
import { normalizeText } from './helpers'
import { useExerciseFlow } from './useExerciseFlow'

interface Props {
  exercise: FillBlankExercise
  onSolved?: () => void
}

/** Lengkapi Kode: isi bagian `___` pada potongan kode. */
export default function FillBlankExerciseView({ exercise, onSolved }: Props) {
  const totalBlanks = exercise.blanks.length
  const [values, setValues] = useState<string[]>(() =>
    Array.from({ length: totalBlanks }, () => ''),
  )
  const codeRef = useRef<HTMLDivElement>(null)

  const flow = useExerciseFlow(() =>
    exercise.blanks.every((alternatives, index) =>
      alternatives.some(
        (answer) => normalizeText(answer) === normalizeText(values[index] ?? ''),
      ),
    ),
  )

  // Saat "Lihat Jawaban" ditekan, isi semua kotak dengan contoh jawaban benar.
  useEffect(() => {
    if (flow.hintStep === 2) {
      setValues(exercise.blanks.map((alternatives) => alternatives[0]))
    }
  }, [flow.hintStep, exercise.blanks])

  const setValue = (index: number, next: string) => {
    setValues((prev) => prev.map((v, i) => (i === index ? next : v)))
  }

  const allFilled = values.every((value) => normalizeText(value) !== '')

  const check = () => {
    if (!allFilled) return
    if (flow.check()) onSolved?.()
  }

  /** Enter di kotak isian: cek kalau semua terisi, kalau belum lompat ke kotak kosong berikutnya. */
  const onBlankKeyDown = (event: KeyboardEvent<HTMLInputElement>, current: number) => {
    if (event.key !== 'Enter') return
    event.preventDefault()
    if (allFilled) {
      check()
      return
    }
    const nextEmpty =
      values.findIndex((value, i) => i !== current && normalizeText(value) === '') >= 0
        ? values.findIndex((value, i) => i !== current && normalizeText(value) === '')
        : values.findIndex((value) => normalizeText(value) === '')
    if (nextEmpty >= 0) {
      // Cari di dalam kartu soal ini saja, karena soal lain bisa ikut ter-mount.
      const input = codeRef.current?.querySelector<HTMLInputElement>(
        `input[data-blank="${nextEmpty}"]`,
      )
      input?.focus()
      input?.select()
    }
  }

  const lines = exercise.code.split('\n')
  let blankCursor = 0

  return (
    <ExerciseShell
      kindLabel="Lengkapi Kode"
      instruction={exercise.instruction}
      status={flow.status}
      hintStep={flow.hintStep}
      hint={exercise.hint}
      explanation={exercise.explanation}
      canCheck={values.every((value) => normalizeText(value) !== '')}
      onCheck={check}
      onHint={flow.askHint}
      onReset={() => {
        setValues(Array.from({ length: totalBlanks }, () => ''))
        flow.reset()
      }}
    >
      <div
        ref={codeRef}
        className="overflow-hidden rounded-2xl bg-code p-4 font-mono text-[13px] leading-7"
      >
        {lines.map((line, lineIndex) => {
          const parts = line.split('___')
          return (
            <div key={lineIndex} className="flex items-start gap-3">
              <span
                className="w-5 shrink-0 select-none text-right text-[11px] leading-7 text-white/50"
                aria-hidden="true"
              >
                {lineIndex + 1}
              </span>
              <div className="whitespace-pre-wrap text-white/90">
                {parts.map((part, partIndex) => {
                  const isBlankSlot = partIndex < parts.length - 1
                  const blankIndex = blankCursor
                  if (isBlankSlot) blankCursor += 1

                  return (
                    <span key={partIndex}>
                      {part}
                      {isBlankSlot && (
                        <input
                          value={values[blankIndex] ?? ''}
                          onChange={(event) =>
                            setValue(blankIndex, event.target.value)
                          }
                          onKeyDown={(event) =>
                            onBlankKeyDown(event, blankIndex)
                          }
                          data-blank={blankIndex}
                          aria-label={`Isian ke-${blankIndex + 1}`}
                          spellCheck={false}
                          autoComplete="off"
                          style={{
                            width: `${Math.max(
                              6,
                              (values[blankIndex]?.length ?? 0) + 2,
                            )}ch`,
                          }}
                          className="mx-0.5 rounded-md border border-accent/50 bg-white/10 px-1 font-mono text-[13px] leading-5 text-orange-soft outline-none placeholder:text-white/45 focus:border-accent focus:bg-white/15"
                          placeholder="isi..."
                        />
                      )}
                    </span>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </ExerciseShell>
  )
}

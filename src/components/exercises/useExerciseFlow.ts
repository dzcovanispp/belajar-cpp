import { useState } from 'react'

export type ExerciseStatus = 'idle' | 'correct' | 'wrong' | 'revealed'

/** Alur bantuan bertahap: coba sendiri -> petunjuk -> lihat jawaban. */
export function useExerciseFlow(isCorrect: () => boolean) {
  const [status, setStatus] = useState<ExerciseStatus>('idle')
  const [hintStep, setHintStep] = useState<0 | 1 | 2>(0)

  /** Cek jawaban. Hasilnya dikembalikan supaya pemanggil tahu benar atau tidak. */
  const check = (): boolean => {
    // Jawaban yang sudah ditampilkan atau sudah benar tidak perlu dicek ulang.
    if (status === 'revealed' || status === 'correct') return false
    const ok = isCorrect()
    setStatus(ok ? 'correct' : 'wrong')
    return ok
  }

  const askHint = () => {
    if (hintStep === 0) {
      setHintStep(1)
      return
    }
    setHintStep(2)
    setStatus('revealed')
  }

  const reset = () => {
    setStatus('idle')
    setHintStep(0)
  }

  return { status, hintStep, check, askHint, reset }
}

import { useSyncExternalStore } from 'react'
import type { ProgressState } from '../types/curriculum'

const STORAGE_KEY = 'belajar-cpp-progress-v1'

const EMPTY: ProgressState = { completed: [], lastLessonId: null }

let state: ProgressState = load()
const listeners = new Set<() => void>()

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return {
      completed: Array.isArray(parsed.completed)
        ? parsed.completed.filter((id): id is string => typeof id === 'string')
        : [],
      lastLessonId:
        typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : null,
    }
  } catch {
    return EMPTY
  }
}

function save(next: ProgressState) {
  state = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // localStorage penuh atau diblokir: progres tetap jalan di memori.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return state
}

/** API progres: dipakai Navbar, Beranda, dan halaman belajar. */
export const progressStore = {
  markComplete(lessonId: string) {
    const completed = state.completed.includes(lessonId)
      ? state.completed
      : [...state.completed, lessonId]
    save({ ...state, completed })
  },

  unmarkComplete(lessonId: string) {
    save({
      ...state,
      completed: state.completed.filter((id) => id !== lessonId),
    })
  },

  setLastLesson(lessonId: string) {
    save({ ...state, lastLessonId: lessonId })
  },

  reset() {
    save({ ...EMPTY, completed: [], lastLessonId: null })
  },

  /** Teks JSON siap dibagikan/disimpan sebagai cadangan. */
  exportJSON(): string {
    return JSON.stringify(state, null, 2)
  },

  /** Baca cadangan JSON. Return false kalau isinya tidak valid. */
  importJSON(text: string): boolean {
    try {
      const parsed = JSON.parse(text) as Partial<ProgressState>
      if (!parsed || typeof parsed !== 'object') return false
      const completed = Array.isArray(parsed.completed)
        ? parsed.completed.filter((id): id is string => typeof id === 'string')
        : []
      const lastLessonId =
        typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : null
      save({ completed, lastLessonId })
      return true
    } catch {
      return false
    }
  },
}

export interface ProgressApi {
  completed: string[]
  lastLessonId: string | null
  isCompleted: (lessonId: string) => boolean
  completedCount: number
  /** Ada progres tersimpan (pernah selesai atau pernah membuka materi). */
  hasProgress: boolean
}

export function useProgress(): ProgressApi {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)

  return {
    completed: snapshot.completed,
    lastLessonId: snapshot.lastLessonId,
    isCompleted: (lessonId: string) => snapshot.completed.includes(lessonId),
    completedCount: snapshot.completed.length,
    hasProgress:
      snapshot.completed.length > 0 || snapshot.lastLessonId !== null,
  }
}

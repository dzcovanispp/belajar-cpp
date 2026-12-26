import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  List,
  Menu,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import FillBlankExerciseView from '../components/exercises/FillBlankExercise'
import FixBugExerciseView from '../components/exercises/FixBugExercise'
import MiniCodeExerciseView from '../components/exercises/MiniCodeExercise'
import PredictOutputExerciseView from '../components/exercises/PredictOutputExercise'
import CodeBlock from '../components/lesson/CodeBlock'
import LessonSidebar from '../components/layout/LessonSidebar'
import { allLessons, findLessonBySlug } from '../data/sections/catalog'
import type { CatalogLesson } from '../data/sections/catalog'
import { progressStore, useProgress } from '../hooks/useProgress'
import type { Exercise } from '../types/curriculum'

function ExerciseView({
  exercise,
  onSolved,
}: {
  exercise: Exercise
  onSolved?: () => void
}) {
  switch (exercise.kind) {
    case 'predict-output':
      return (
        <PredictOutputExerciseView exercise={exercise} onSolved={onSolved} />
      )
    case 'fill-blank':
      return <FillBlankExerciseView exercise={exercise} onSolved={onSolved} />
    case 'fix-bug':
      return <FixBugExerciseView exercise={exercise} onSolved={onSolved} />
    case 'mini-code':
      return <MiniCodeExerciseView exercise={exercise} onSolved={onSolved} />
  }
}

export default function LessonPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const lesson = slug ? findLessonBySlug(slug) : undefined
  const { isCompleted } = useProgress()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [tab, setTab] = useState(0)
  const [solved, setSolved] = useState<Record<string, boolean>>({})

  // Di HP daftar materi mulai tertutup; di layar lebar mulai terbuka.
  // Ikut menyesuaikan kalau jendela diubah ukurannya.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const sync = () => setSidebarOpen(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  // Laci daftar materi di HP: tombol Esc menutup, dan halaman di belakang dikunci.
  const isDrawer = sidebarOpen && !isWideScreen()
  useEffect(() => {
    if (!isDrawer) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isDrawer])

  const index = lesson
    ? allLessons.findIndex((item) => item.id === lesson.id)
    : -1
  const prevLesson = index > 0 ? allLessons[index - 1] : undefined
  const nextLesson =
    index >= 0 && index < allLessons.length - 1 ? allLessons[index + 1] : undefined

  // Catat materi terakhir yang dibuka.
  useEffect(() => {
    if (lesson) progressStore.setLastLesson(lesson.id)
  }, [lesson])

  // Reset tab & status latihan tiap ganti materi.
  useEffect(() => {
    setTab(0)
    setSolved({})
  }, [slug])

  const exercises = useMemo(() => lesson?.exercises ?? [], [lesson])
  const hasContent = Boolean(lesson?.summary || lesson?.codeLines?.length)

  const closeSidebar = () => {
    if (window.innerWidth < 1024) setSidebarOpen(false)
  }

  const finishAndNext = () => {
    if (!lesson) return
    progressStore.markComplete(lesson.id)
    navigate(nextLesson ? `/materi/${nextLesson.slug}` : '/')
  }

  return (
    <div className="flex">
      <LessonSidebar
        currentLessonId={lesson?.id}
        open={sidebarOpen}
        onClose={closeSidebar}
      />

      <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          {/* Baris atas: tombol daftar materi + breadcrumb */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((open) => !open)}
              aria-expanded={sidebarOpen}
              aria-controls="daftar-materi"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-hero-to/60 hover:bg-blue-soft"
            >
              {sidebarOpen ? (
                <Menu className="h-4 w-4" aria-hidden="true" />
              ) : (
                <List className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="lg:hidden">Pilih Materi Lain</span>
              <span className="hidden lg:inline">
                {sidebarOpen ? 'Sembunyikan Daftar' : 'Daftar Materi'}
              </span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted"
            >
              <Link to="/" className="hover:text-blue-ink">
                Beranda
              </Link>
              {lesson && (
                <>
                  <span aria-hidden="true">/</span>
                  <span>Bagian {lesson.sectionId}</span>
                  <span aria-hidden="true">/</span>
                  <span className="font-medium text-ink">
                    {lesson.id} {lesson.title}
                  </span>
                </>
              )}
            </nav>
          </div>

          {!lesson ? (
            <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
              <h1 className="text-2xl font-bold text-ink">
                Materi tidak ditemukan
              </h1>
              <p className="mt-2 text-sm text-ink-muted">
                Coba cari lewat tombol pencarian di atas.
              </p>
              <Link
                to="/"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-ink hover:bg-accent-hover"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Kembali ke Beranda
              </Link>
            </div>
          ) : (
            <>
              {!hasContent ? (
                <EmptyLesson lesson={lesson} nextLesson={nextLesson} />
              ) : (
                <>
                  <header className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-ink">
                      Bagian {lesson.sectionId} · {lesson.sectionTitle}
                    </p>
                    <h1 className="mt-1 flex items-center gap-2 text-2xl font-bold text-ink sm:text-3xl">
                      {lesson.id} {lesson.title}
                      {isCompleted(lesson.id) && (
                        <CheckCircle2
                          className="h-6 w-6 shrink-0 text-emerald-600"
                          aria-label="Materi sudah selesai"
                        />
                      )}
                    </h1>
                  </header>

                  <div className="mt-5 grid gap-6 lg:grid-cols-2">
                    {/* Kolom kiri: materi ringkas (min-w-0 agar blok kode bisa di-scroll, bukan melebar) */}
                    <section aria-label="Materi" className="min-w-0">
                      {lesson.summary && (
                        <div className="rounded-2xl border border-line bg-surface p-5">
                          <h2 className="flex items-center gap-2 text-sm font-semibold text-blue-ink">
                            <BookOpen
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            Intinya Apa?
                          </h2>
                          <p className="mt-2 text-[15px] leading-relaxed text-ink">
                            {lesson.summary}
                          </p>
                        </div>
                      )}

                      {lesson.codeLines && lesson.codeLines.length > 0 && (
                        <div className="mt-4">
                          <CodeBlock
                            code={lesson.codeLines
                              .map((line) => line.code)
                              .join('\n')}
                            lines={lesson.codeLines}
                          />
                        </div>
                      )}

                      {lesson.cautions && lesson.cautions.length > 0 && (
                        <div className="mt-4 rounded-2xl border border-orange-ink/15 bg-orange-soft p-4">
                          <h2 className="flex items-center gap-2 text-sm font-semibold text-orange-deep">
                            <AlertTriangle
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                            Hati-hati!
                          </h2>
                          <ul className="mt-2 space-y-1.5">
                            {lesson.cautions.map((caution) => (
                              <li
                                key={caution}
                                className="flex gap-2 text-sm leading-relaxed text-orange-deep"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-ink" />
                                {caution}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </section>

                    {/* Kolom kanan: area latihan */}
                    <section aria-label="Latihan" className="min-w-0">
                      {exercises.length > 0 ? (
                        <>
                          <div
                            role="tablist"
                            aria-label="Daftar soal"
                            className="flex flex-wrap gap-2"
                          >
                            {exercises.map((exercise, i) => (
                              <button
                                key={exercise.id}
                                type="button"
                                role="tab"
                                aria-selected={tab === i}
                                onClick={() => setTab(i)}
                                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                                  tab === i
                                    ? 'bg-blue-soft text-blue-ink'
                                    : 'bg-surface text-ink-muted hover:bg-blue-soft/60'
                                }`}
                              >
                                Soal {i + 1}
                                {solved[exercise.id] && (
                                  <CheckCircle2
                                    className="h-4 w-4 text-emerald-600"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            ))}
                          </div>

                          {exercises[tab] && (
                            <div className="mt-3" role="tabpanel">
                              <ExerciseView
                                key={`${lesson.id}-${exercises[tab].id}`}
                                exercise={exercises[tab]}
                                onSolved={() =>
                                  setSolved((prev) => ({
                                    ...prev,
                                    [exercises[tab].id]: true,
                                  }))
                                }
                              />
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="rounded-2xl border border-dashed border-line bg-surface p-5 text-sm text-ink-muted">
                          Belum ada latihan di materi ini.
                        </div>
                      )}
                    </section>
                  </div>

                  {/* Navigasi bawah */}
                  <nav
                    aria-label="Navigasi materi"
                    className="sticky bottom-0 z-20 mt-8 flex items-center justify-between gap-3 border-t border-line bg-page/95 py-3 backdrop-blur"
                  >
                    {prevLesson ? (
                      <Link
                        to={`/materi/${prevLesson.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:bg-blue-soft hover:text-blue-ink"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span className="hidden sm:inline">
                          Materi Sebelumnya
                        </span>
                        <span className="sm:hidden">Sebelumnya</span>
                      </Link>
                    ) : (
                      <span aria-hidden="true" />
                    )}

                    <button
                      type="button"
                      onClick={finishAndNext}
                      className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-hover"
                    >
                      {isCompleted(lesson.id)
                        ? 'Lanjut'
                        : 'Tandai Selesai & Lanjut'}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </nav>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

/** Apakah layar selebar desktop (>= 1024px)? Dipakai untuk bedakan laci HP vs panel samping. */
function isWideScreen() {
  return window.matchMedia('(min-width: 1024px)').matches
}

/** Materi yang belum ditulis (bagian 3-8 menunggu fase berikutnya). */
function EmptyLesson({
  lesson,
  nextLesson,
}: {
  lesson: CatalogLesson
  nextLesson?: CatalogLesson
}) {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-blue-ink">
        Bagian {lesson.sectionId} · {lesson.sectionTitle}
      </p>
      <h1 className="mt-1 text-2xl font-bold text-ink">
        {lesson.id} {lesson.title}
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
        Materi ini belum ditulis. Sampai jumpa di bagian berikutnya.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-soft px-4 py-2.5 text-sm font-semibold text-blue-ink transition-colors hover:bg-blue-soft/70"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Beranda
        </Link>
        {nextLesson && (
          <Link
            to={`/materi/${nextLesson.slug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-hover"
          >
            Materi Berikutnya
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  )
}

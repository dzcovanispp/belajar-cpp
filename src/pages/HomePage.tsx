import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'
import InfoStrip from '../components/home/InfoStrip'
import HeroBanner from '../components/home/HeroBanner'
import ProgressTools from '../components/home/ProgressTools'
import {
  countCompletedLessons,
  isCourseComplete,
  resumeLesson,
  sections,
  totalLessons,
  totalSections,
} from '../data/sections/catalog'
import { useProgress } from '../hooks/useProgress'
import { usePageTitle } from '../hooks/usePageTitle'
import { routes } from '../routes'

export default function HomePage() {
  usePageTitle()
  const { completed, lastLessonId, hasProgress } = useProgress()
  const doneCount = countCompletedLessons(completed)
  const percent =
    totalLessons === 0 ? 0 : Math.round((doneCount / totalLessons) * 100)

  // Bar progres diisi pelan dari 0 setelah halaman tampil (smooth fill).
  const [fillPercent, setFillPercent] = useState(0)
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setFillPercent(percent))
    return () => window.cancelAnimationFrame(frame)
  }, [percent])

  // Hero cuma bilang "Lanjut: ..." kalau memang sudah ada progres.
  // Pemula total tetap melihat "Mulai Belajar".
  const nextLesson = resumeLesson(completed, lastLessonId)
  const allDone = isCourseComplete(completed)

  return (
    <div>
      <HeroBanner
        targetLesson={nextLesson}
        hasProgress={hasProgress}
        allDone={allDone}
      />

      <InfoStrip />

      <Container
        id={routes.petaAnchorId}
        className="scroll-mt-20 pb-16 pt-8 sm:pt-10"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-ink sm:text-2xl">
              Peta {totalSections} Bagian Belajar
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Semua bagian bisa dibuka kapan saja.
            </p>
          </div>

          <div className="w-full sm:w-72">
            <p className="text-sm font-medium text-ink">
              Progres Kamu: {doneCount} dari {totalLessons} Materi
            </p>
            <div
              className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-blue-soft"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={totalLessons}
              aria-valuenow={doneCount}
              aria-label="Progres belajar keseluruhan"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-dark to-blue-mid transition-[width] duration-700 ease-out"
                style={{ width: `${fillPercent}%` }}
              />
            </div>
            {allDone && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-blue-dark">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-blue-dark"
                  aria-hidden="true"
                />
                Semua materi sudah selesai.
              </p>
            )}
          </div>
        </div>

        <ProgressTools />

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {sections.map((section, index) => {
            const done = section.lessons.filter((lesson) =>
              completed.includes(lesson.id),
            ).length
            const total = section.lessons.length
            const finished = total > 0 && done === total
            const first = section.lessons[0]

            return (
              <Link
                key={section.id}
                to={first ? routes.materi(first.slug) : routes.home}
                style={{ animationDelay: `${80 + index * 45}ms` }}
                className="fade-up group flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-[0_8px_24px_-14px_rgba(30,41,59,0.28)] transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-blue-mid hover:shadow-[0_14px_30px_-16px_rgba(30,41,59,0.35)]"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-soft text-base font-bold text-blue-dark">
                    {section.id}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-ink">
                      Bagian {section.id}: {section.title}
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-ink-muted">
                      {section.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      finished ? 'text-blue-dark' : 'text-ink-muted'
                    }`}
                  >
                    {finished && (
                      <CheckCircle2 className="h-4 w-4 text-blue-dark" aria-hidden="true" />
                    )}
                    {done}/{total} selesai
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-soft px-3.5 py-2 text-sm font-semibold text-blue-dark transition-colors group-hover:bg-blue-dark group-hover:text-white">
                    Buka Bagian
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </Container>
    </div>
  )
}

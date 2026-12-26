import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import FeatureCards from '../components/home/FeatureCards'
import HeroBanner from '../components/home/HeroBanner'
import {
  allLessons,
  firstUnfinishedLesson,
  sections,
  totalLessons,
} from '../data/sections/catalog'
import { useProgress } from '../hooks/useProgress'

export default function HomePage() {
  const { completed, lastLessonId } = useProgress()
  const doneCount = completed.filter((id) =>
    sections.some((section) => section.lessons.some((lesson) => lesson.id === id)),
  ).length
  const percent =
    totalLessons === 0 ? 0 : Math.round((doneCount / totalLessons) * 100)

  // Hero cuma bilang "Lanjut: ..." kalau memang sudah ada progres.
  // Pemula total tetap melihat "Mulai Belajar".
  const hasProgress = completed.length > 0 || lastLessonId !== null
  const lastLesson = lastLessonId
    ? allLessons.find((lesson) => lesson.id === lastLessonId)
    : undefined
  const nextLesson = hasProgress
    ? (lastLesson ?? firstUnfinishedLesson(completed))
    : null

  return (
    <div>
      <HeroBanner nextLesson={nextLesson} />

      <FeatureCards />

      <section
        id="peta-bagian"
        className="mx-auto max-w-5xl scroll-mt-20 px-4 pb-16 pt-10 sm:px-6 sm:pt-14"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-ink sm:text-2xl">
              Peta 8 Bagian Belajar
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
                className="h-full rounded-full bg-gradient-to-r from-hero-from to-hero-to transition-all"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {sections.map((section) => {
            const done = section.lessons.filter((lesson) =>
              completed.includes(lesson.id),
            ).length
            const total = section.lessons.length
            const finished = done === total
            const first = section.lessons[0]

            return (
              <Link
                key={section.id}
                to={`/materi/${first.slug}`}
                className="group flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-[0_8px_24px_-14px_rgba(30,41,59,0.28)] transition-all hover:-translate-y-0.5 hover:border-hero-to/60"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-soft text-base font-bold text-blue-ink">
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

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      finished ? 'text-blue-ink' : 'text-ink-muted'
                    }`}
                  >
                    {finished && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    )}
                    {done}/{total} selesai
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl bg-blue-soft px-3.5 py-2 text-sm font-semibold text-blue-ink transition-colors group-hover:bg-hero-from group-hover:text-white">
                    Buka Bagian
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}

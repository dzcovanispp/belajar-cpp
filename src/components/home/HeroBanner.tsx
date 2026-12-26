import { ArrowRight, PlayCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { CatalogLesson } from '../../data/sections/catalog'
import HeroIllustrationSVG from './HeroIllustrationSVG'

interface HeroBannerProps {
  /** Kalau ada progres, tombol berubah jadi "Lanjut: [Materi]". */
  nextLesson: CatalogLesson | null
}

export default function HeroBanner({ nextLesson }: HeroBannerProps) {
  const label = nextLesson ? `Lanjut: ${nextLesson.title}` : 'Mulai Belajar'
  const to = nextLesson ? `/materi/${nextLesson.slug}` : '/materi/1-1-apa-itu-cpp'

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-gradient-to-br from-hero-from via-hero-from to-hero-to pb-28 pt-10 sm:pb-32 sm:pt-14"
    >
      {/* Ornamen latar tipis */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-white/5"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Belajar C++ dari Nol
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base text-white sm:text-lg lg:mx-0">
            Materi singkat, bahasa santai, langsung latihan per bagian.
          </p>
          <Link
            to={to}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-base font-semibold text-ink shadow-lg shadow-ink/10 transition-colors hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {nextLesson ? (
              <PlayCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <span className="max-w-[16rem] truncate sm:max-w-none">
              {label}
            </span>
          </Link>
        </div>

        <div className="mx-auto w-full max-w-sm lg:max-w-md">
          <HeroIllustrationSVG />
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import {
  BookOpen,
  FileCode2,
  Home,
  LayoutGrid,
  PlayCircle,
  Search,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { firstUnfinishedLesson } from '../../data/sections/catalog'
import { useProgress } from '../../hooks/useProgress'
import QuickSearch from './QuickSearch'

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  const { completed, lastLessonId } = useProgress()
  const nextLesson = firstUnfinishedLesson(completed)
  const hasProgress = completed.length > 0 || lastLessonId !== null
  const ctaLabel = hasProgress ? 'Lanjut Belajar' : 'Mulai Belajar'
  const onHome = location.pathname === '/'

  const linkBase =
    'rounded-xl px-3 py-2 text-sm font-medium transition-colors'
  const linkIdle = 'text-ink-muted hover:bg-blue-soft hover:text-blue-ink'
  const linkActive = 'bg-blue-soft text-blue-ink'

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4 sm:gap-3 sm:px-6">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 text-ink"
            aria-label="Belajar C++ — kembali ke Beranda"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-hero-from text-white">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="hidden text-base font-bold sm:block">
              Belajar C++
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="ml-auto hidden items-center gap-1 md:flex"
          >
            <Link
              to="/"
              className={`${linkBase} ${onHome ? linkActive : linkIdle}`}
            >
              Beranda
            </Link>
            <Link
              to="/#peta-bagian"
              className={`${linkBase} ${linkIdle}`}
            >
              Daftar Materi
            </Link>
            <Link
              to="/ringkasan"
              className={`${linkBase} ${
                location.pathname === '/ringkasan' ? linkActive : linkIdle
              }`}
            >
              Ringkasan Sintaks
            </Link>
          </nav>

          {/* Navigasi versi HP */}
          <nav
            aria-label="Navigasi utama versi HP"
            className="ml-auto flex items-center gap-0.5 md:hidden"
          >
            <Link
              to="/"
              aria-label="Beranda"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-muted hover:bg-blue-soft hover:text-blue-ink"
            >
              <Home className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              to="/#peta-bagian"
              aria-label="Daftar Materi"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-muted hover:bg-blue-soft hover:text-blue-ink"
            >
              <LayoutGrid className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              to="/ringkasan"
              aria-label="Ringkasan Sintaks"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-muted hover:bg-blue-soft hover:text-blue-ink"
            >
              <FileCode2 className="h-5 w-5" aria-hidden="true" />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Cari materi cepat"
            aria-haspopup="dialog"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-blue-soft hover:text-blue-ink"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </button>

          <Link
            to={`/materi/${nextLesson.slug}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-3 py-2 text-sm font-semibold text-ink transition-colors hover:bg-accent-hover sm:px-4"
          >
            <PlayCircle className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{ctaLabel}</span>
            <span className="sm:hidden">Belajar</span>
          </Link>
        </div>
      </header>

      <QuickSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

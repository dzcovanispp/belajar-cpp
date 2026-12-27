import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import QuickSearch from './components/layout/QuickSearch'
import CheatSheetPage from './pages/CheatSheetPage'
import HomePage from './pages/HomePage'
import LessonPage from './pages/LessonPage'
import { routes } from './routes'

/** Ambil elemen dari hash URL dengan aman; hash yang bukan id valid tidak boleh bikin crash. */
function findTarget(hash: string): Element | null {
  try {
    const id = decodeURIComponent(hash.replace(/^#/, ''))
    return id ? document.getElementById(id) : null
  } catch {
    return null
  }
}

/** Scroll ke anchor (#peta-bagian) setelah pindah halaman; tanpa anchor kembali ke atas. */
function ScrollToHash() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    const target = hash ? findTarget(hash) : null
    if (!target) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    target.scrollIntoView({
      behavior: reduceMotion ? 'instant' : 'smooth',
      block: 'start',
    })
  }, [pathname, hash, key])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Navbar />
      <main>
        <Routes>
          <Route path={routes.home} element={<HomePage />} />
          <Route path={routes.patterns.materi} element={<LessonPage />} />
          <Route path={routes.patterns.ringkasan} element={<CheatSheetPage />} />
          <Route path="*" element={<Navigate to={routes.home} replace />} />
        </Routes>
      </main>
      <QuickSearch />
    </BrowserRouter>
  )
}

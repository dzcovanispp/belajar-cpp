import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import CheatSheetPage from './pages/CheatSheetPage'
import HomePage from './pages/HomePage'
import LessonPage from './pages/LessonPage'
import { routes } from './routes'

/** Scroll ke anchor (#peta-bagian) setelah pindah halaman. */
function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    const target = document.querySelector(hash)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [pathname, hash])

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
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

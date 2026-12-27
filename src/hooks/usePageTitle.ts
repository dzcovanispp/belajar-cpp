import { useEffect } from 'react'
import { APP } from '../config'

/**
 * Samakan judul tab browser dengan halaman yang sedang dibuka.
 * Tanpa `title`, judul kembali ke nama utama situs (Beranda).
 */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${APP.name}` : APP.title
  }, [title])
}

/** Tautan keluar ke portal belajar utama (semua materi belajar IT). */
export const PORTAL = {
  url: 'https://belajar-it.vercel.app/',
  /** Nama di breadcrumb kiri Navbar. */
  crumb: 'Belajar IT',
  /** Nama di dropdown pindah kursus. */
  label: 'Portal IT',
} as const

/** Situs kursus lain di ekosistem yang sama. */
export const PYTHON = {
  url: 'https://belajar-python-delta.vercel.app/',
  label: 'Belajar Python',
  /** Logo diambil (disalin) dari proyek belajar-python: public/logo-256.png. */
  logo: '/logo-python.png',
} as const

/** Identitas situs dipakai di beberapa tempat (Navbar, hero, dsb). */
export const APP = {
  name: 'Belajar C++',
  /** Judul utama di hero Beranda. */
  title: 'Belajar C++ dari Nol',
  /** Nama pendek di Course Switcher Navbar. */
  shortName: 'C++',
  /** Logo ada di public/logo.png (hasil olahan dari revisi/logo.jpeg). */
  logo: '/logo.png',
} as const

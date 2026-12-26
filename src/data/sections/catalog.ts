import type { Lesson, Section } from '../../types/curriculum'
import { section01Lessons } from './section01'
import { section02Lessons } from './section02'
import { section03Lessons } from './section03'
import { section04Lessons } from './section04'
import { section05Lessons } from './section05'
import { section06Lessons } from './section06'
import { section07Lessons } from './section07'
import { section08Lessons } from './section08'

/** Isi lengkap materi dari sectionXX.ts. */
const contentLessons: Partial<Record<string, Partial<Lesson>>> = {
  ...section01Lessons,
  ...section02Lessons,
  ...section03Lessons,
  ...section04Lessons,
  ...section05Lessons,
  ...section06Lessons,
  ...section07Lessons,
  ...section08Lessons,
}

/**
 * Peta 8 bagian belajar (judul & urutan mengikuti CURRICULUM.md).
 * Isi lengkap tiap materi ditulis di section01.ts ... section08.ts.
 * Di sini hanya kerangka yang dipakai Beranda, Navbar, dan pencarian cepat.
 */
export const sections: Section[] = [
  {
    id: 1,
    title: 'Kenalan & Program Pertama',
    summary: 'Mengerti cara kerja C++ dan bisa menampilkan tulisan di layar.',
    lessons: [
      {
        id: '1.1',
        slug: '1-1-apa-itu-cpp',
        title: 'Apa itu C++ & Compiler?',
        keywords: ['compiler', 'pengertian'],
      },
      {
        id: '1.2',
        slug: '1-2-kerangka-program',
        title: 'Kerangka Wajib Program C++',
        keywords: ['include', 'iostream', 'main', 'int main'],
      },
      {
        id: '1.3',
        slug: '1-3-menampilkan-teks',
        title: 'Menampilkan Teks ke Layar',
        keywords: ['cout', 'std', 'endl', 'pindah baris', 'print'],
      },
      {
        id: '1.4',
        slug: '1-4-komentar',
        title: 'Menulis Catatan di Kode',
        keywords: ['komentar', 'comment', 'catatan'],
      },
    ],
  },
  {
    id: 2,
    title: 'Menyimpan Data & Hitungan Dasar',
    summary: 'Belajar membuat tempat simpan data, minta input, dan berhitung.',
    lessons: [
      {
        id: '2.1',
        slug: '2-1-variabel',
        title: 'Variabel',
        keywords: ['variable', 'tempat simpan'],
      },
      {
        id: '2.2',
        slug: '2-2-jenis-data',
        title: 'Jenis-Jenis Data',
        keywords: ['int', 'double', 'char', 'bool', 'string', 'tipe data'],
      },
      {
        id: '2.3',
        slug: '2-3-konstanta',
        title: 'Data Tetap (const)',
        keywords: ['const', 'konstanta', 'tetap'],
      },
      {
        id: '2.4',
        slug: '2-4-input-keyboard',
        title: 'Menerima Input dari Keyboard',
        keywords: ['cin', 'getline', 'input'],
      },
      {
        id: '2.5',
        slug: '2-5-hitungan-matematika',
        title: 'Hitungan Matematika',
        keywords: ['matematika', 'modulo', 'sisa bagi', 'operator'],
      },
    ],
  },
  {
    id: 3,
    title: 'Membuat Program Bisa Memilih',
    summary: 'Mengatur program agar melakukan hal berbeda sesuai kondisi.',
    lessons: [
      {
        id: '3.1',
        slug: '3-1-membandingkan-nilai',
        title: 'Membandingkan Nilai',
        keywords: ['perbandingan', 'sama dengan', 'operator'],
      },
      {
        id: '3.2',
        slug: '3-2-menggabungkan-kondisi',
        title: 'Menggabungkan Kondisi',
        keywords: ['dan', 'atau', 'bukan', 'logika'],
      },
      {
        id: '3.3',
        slug: '3-3-percabangan-if',
        title: 'Percabangan if, else if, dan else',
        keywords: ['if', 'else', 'kondisi'],
      },
      {
        id: '3.4',
        slug: '3-4-switch-case',
        title: 'Pilihan Cepat dengan switch-case',
        keywords: ['switch', 'case', 'pilihan'],
      },
    ],
  },
  {
    id: 4,
    title: 'Mengulang Perintah Otomatis (Loop)',
    summary: 'Menjalankan perintah berkali-kali tanpa menulis kode berulang.',
    lessons: [
      {
        id: '4.1',
        slug: '4-1-loop-for',
        title: 'Perulangan for',
        keywords: ['for', 'loop', 'ulang'],
      },
      {
        id: '4.2',
        slug: '4-2-loop-while',
        title: 'Perulangan while dan do-while',
        keywords: ['while', 'do-while', 'loop'],
      },
      {
        id: '4.3',
        slug: '4-3-break-continue',
        title: 'Mengatur Loop',
        keywords: ['break', 'continue', 'berhenti', 'lompat'],
      },
      {
        id: '4.4',
        slug: '4-4-loop-bersarang',
        title: 'Loop di Dalam Loop',
        keywords: ['nested', 'pola', 'baris kolom'],
      },
    ],
  },
  {
    id: 5,
    title: 'Memecah Kode Jadi Fungsi',
    summary: 'Membungkus kode ke bagian kecil supaya rapi dan bisa dipakai lagi.',
    lessons: [
      {
        id: '5.1',
        slug: '5-1-membuat-fungsi',
        title: 'Membuat & Memanggil Fungsi',
        keywords: ['fungsi', 'function', 'void', 'return'],
      },
      {
        id: '5.2',
        slug: '5-2-parameter-fungsi',
        title: 'Mengirim Data ke Fungsi',
        keywords: ['parameter', 'argumen'],
      },
      {
        id: '5.3',
        slug: '5-3-lokal-global',
        title: 'Wilayah Hidup Variabel',
        keywords: ['scope', 'lokal', 'global'],
      },
      {
        id: '5.4',
        slug: '5-4-reference',
        title: 'Kirim Salinan vs Kirim Aslinya',
        keywords: ['reference', 'referensi', 'ampersand', 'salinan'],
      },
    ],
  },
  {
    id: 6,
    title: 'Menyimpan Banyak Data Sekaligus',
    summary: 'Menyimpan daftar angka atau teks tanpa membuat banyak variabel.',
    lessons: [
      {
        id: '6.1',
        slug: '6-1-array',
        title: 'Array Dasar',
        keywords: ['array', 'daftar', 'indeks'],
      },
      {
        id: '6.2',
        slug: '6-2-vector',
        title: 'std::vector',
        keywords: ['vector', 'dinamis', 'push_back'],
      },
      {
        id: '6.3',
        slug: '6-3-range-for',
        title: 'Membaca Semua Isi Daftar dengan Cepat',
        keywords: ['range', 'for each', 'foreach'],
      },
      {
        id: '6.4',
        slug: '6-4-string',
        title: 'Mengolah Teks std::string',
        keywords: ['string', 'teks', 'length', 'substr'],
      },
    ],
  },
  {
    id: 7,
    title: 'Mengenal Memori & Membuat Tipe Data Sendiri',
    summary:
      'Mengerti letak data di memori dan menggabungkan beberapa data jadi satu.',
    lessons: [
      {
        id: '7.1',
        slug: '7-1-alamat-memori',
        title: 'Alamat Memori & Reference',
        keywords: ['memori', 'alamat', 'reference', 'ampersand'],
      },
      {
        id: '7.2',
        slug: '7-2-pointer',
        title: 'Kenalan dengan Pointer',
        keywords: ['pointer', 'bintang', 'alamat'],
      },
      {
        id: '7.3',
        slug: '7-3-struct',
        title: 'struct',
        keywords: ['struct', 'paket data', 'siswa'],
      },
      {
        id: '7.4',
        slug: '7-4-enum',
        title: 'enum',
        keywords: ['enum', 'pilihan tetap'],
      },
    ],
  },
  {
    id: 8,
    title: 'Dasar Class & Object (OOP)',
    summary:
      'Mengenal cara penulisan C++ modern untuk bikin kode besar lebih teratur.',
    lessons: [
      {
        id: '8.1',
        slug: '8-1-class-object',
        title: 'Apa itu class dan object?',
        keywords: ['class', 'object', 'oop', 'cetakan'],
      },
      {
        id: '8.2',
        slug: '8-2-data-dan-fungsi-class',
        title: 'Data & Fungsi di Dalam class',
        keywords: ['method', 'atribut', 'class'],
      },
      {
        id: '8.3',
        slug: '8-3-public-private',
        title: 'Akses public dan private',
        keywords: ['public', 'private', 'akses', 'enkapsulasi'],
      },
      {
        id: '8.4',
        slug: '8-4-constructor',
        title: 'Constructor',
        keywords: ['constructor', 'inisialisasi'],
      },
    ],
  },
]

/** Semua materi dalam urutan belajar (1.1 → 8.4). */
export const allLessons = sections.flatMap((section) =>
  section.lessons.map((lesson) => {
    // Data contoh/isi lengkap tidak boleh menimpa id, slug, atau judul katalog.
    const extra = contentLessons[lesson.id] ?? {}
    return {
      ...lesson,
      ...extra,
      id: lesson.id,
      slug: lesson.slug,
      title: lesson.title,
      keywords: [
        ...new Set([...(lesson.keywords ?? []), ...(extra.keywords ?? [])]),
      ],
      sectionId: section.id,
      sectionTitle: section.title,
    }
  }),
)

export type CatalogLesson = (typeof allLessons)[number]

export const totalLessons = allLessons.length

export function findLessonBySlug(slug: string): CatalogLesson | undefined {
  return allLessons.find((lesson) => lesson.slug === slug)
}

export function findSectionByLessonId(lessonId: string): Section | undefined {
  return sections.find((section) =>
    section.lessons.some((lesson) => lesson.id === lessonId),
  )
}

/** Langkah lanjutan: materi pertama yang belum selesai. */
export function firstUnfinishedLesson(completed: string[]): CatalogLesson {
  return (
    allLessons.find((lesson) => !completed.includes(lesson.id)) ?? allLessons[0]
  )
}

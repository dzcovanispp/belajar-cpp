/** Satu baris kode beserta penjelasan singkat (1 kalimat). */
export interface CodeLine {
  code: string
  note: string
}

interface BaseExercise {
  id: string
  /** Instruksi singkat, maksimal 2 kalimat. */
  instruction: string
  /** Petunjuk bertahap pertama. */
  hint: string
  /** Kenapa jawabannya benar / salah. */
  explanation: string
}

/** Tebak Output: baca kode pendek, pilih atau ketik hasilnya. */
export interface PredictOutputExercise extends BaseExercise {
  kind: 'predict-output'
  code: string
  options?: string[]
  /** Jawaban benar (dibandingkan tanpa spasi berlebih). */
  answer: string
  /** Terima jawaban tulis tangan juga, bukan cuma pilihan. */
  acceptTyped?: boolean
}

/** Lengkapi Kode: isi bagian `___` pada kode. */
export interface FillBlankExercise extends BaseExercise {
  kind: 'fill-blank'
  /** Kode dengan penanda `___` untuk tiap isian. */
  code: string
  /** Satu daftar alternatif jawaban benar untuk tiap isian, berurutan. */
  blanks: string[][]
}

/** Perbaiki Error: cari 1 kesalahan kecil lalu betulkan. */
export interface FixBugExercise extends BaseExercise {
  kind: 'fix-bug'
  buggyCode: string
  /** Jawaban benar setelah diperbaiki. */
  solution: string
}

/** Satu aturan struktur yang dicek otomatis pada `mini-code`. */
export interface MiniCodeRule {
  /** Nama aturan yang ditampilkan kalau belum terpenuhi. */
  label: string
  /** Pola regex (gaya JS) yang harus cocok di kode jawaban. */
  pattern: string
  /** Opsi regex, default `m` (per baris). */
  flags?: string
}

/** Tulis Kode Singkat: tulis 3–8 baris sesuai perintah. */
export interface MiniCodeExercise extends BaseExercise {
  kind: 'mini-code'
  /** Aturan struktur yang ditampilkan sebagai daftar syarat. */
  requirements: string[]
  /** Versi otomatis dari syarat; kalau kosong, jawaban dibandingkan dengan contoh. */
  checks?: MiniCodeRule[]
  sampleAnswer: string
}

export type Exercise =
  | PredictOutputExercise
  | FillBlankExercise
  | FixBugExercise
  | MiniCodeExercise

export type ExerciseKind = Exercise['kind']

/** Isi lengkap satu materi (bagian yang boleh kosong saat belum ditulis). */
export interface LessonContent {
  /** Inti materi, maksimal 2 kalimat. */
  summary?: string
  /** Kata kunci tambahan untuk pencarian cepat. */
  keywords?: string[]
  /** Potongan kode contoh yang bisa diklik per baris. */
  codeLines?: CodeLine[]
  /** Jebakan umum, maksimal 2 poin. */
  cautions?: string[]
  exercises?: Exercise[]
}

/** Kerangka satu materi: identitas + isi (boleh belum ada). */
export interface Lesson extends LessonContent {
  /** Contoh: "1.2" */
  id: string
  /** Alamat di URL, contoh: "1-2-kerangka-program" */
  slug: string
  title: string
}

/** Bahan satu bagian yang ditulis di sectionXX.ts (satu file = satu bagian). */
export interface SectionModule {
  /** Nomor bagian, contoh: 1 */
  id: number
  title: string
  /** Satu kalimat ringkas isi bagian. */
  summary: string
  /** Daftar materi bagian ini. */
  lessons: Array<Pick<Lesson, 'id' | 'slug' | 'title' | 'keywords'>>
  /** Isi lengkap tiap materi, dikunci dengan id materi. */
  content: Record<string, LessonContent | undefined>
}

export interface Section {
  /** 1 sampai 8 */
  id: number
  title: string
  /** Satu kalimat ringkas isi bagian. */
  summary: string
  lessons: Lesson[]
}

/** Progres belajar yang disimpan di localStorage. */
export interface ProgressState {
  /** Daftar id materi yang sudah selesai. */
  completed: string[]
  /** Materi terakhir yang dibuka. */
  lastLessonId: string | null
}

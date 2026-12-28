import { useEffect, useMemo, useState } from 'react'
import { highlightPerLine } from '../../lib/highlight'
import { useMediaQuery } from '../../hooks/useMediaQuery'

interface PreviewLine {
  code: string
  note: string
}

interface PreviewTab {
  id: string
  label: string
  lines: PreviewLine[]
  /** Output nyata program kalau kode tab ini dijalankan. */
  output: string
}

/** Contoh kode pendek + arti tiap barisnya (bahasa sesederhana materi). */
const TABS: PreviewTab[] = [
  {
    id: 'output',
    label: 'Output',
    output: 'Halo, dunia!',
    lines: [
      {
        code: '#include <iostream>',
        note: 'Mengambil alat input/output dari pustaka C++.',
      },
      {
        code: 'int main() {',
        note: 'Program C++ selalu mulai jalan dari fungsi main.',
      },
      {
        code: '    std::cout << "Halo, dunia!";',
        note: 'std::cout menampilkan tulisan ke layar.',
      },
      {
        code: '    return 0;',
        note: 'return 0 tanda program selesai dengan baik.',
      },
      {
        code: '}',
        note: 'Kurung kurawal penutup menandai akhir main.',
      },
    ],
  },
  {
    id: 'loop',
    label: 'Loop',
    output: '1 2 3',
    lines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input/output supaya bisa mencetak.',
      },
      {
        code: 'int main() {',
        note: 'Titik mulai program.',
      },
      {
        code: '    for (int i = 1; i <= 3; i++) {',
        note: 'for mengulang dari i = 1 sampai 3.',
      },
      {
        code: '        std::cout << i << " ";',
        note: 'Tiap putaran, angka i dicetak ke layar.',
      },
      {
        code: '    }',
        note: 'Kurung ini menutup isi loop.',
      },
      {
        code: '    return 0;',
        note: 'Program selesai dengan rapi.',
      },
    ],
  },
  {
    id: 'fungsi',
    label: 'Fungsi',
    output: 'Halo!',
    lines: [
      {
        code: 'void sapa() {',
        note: 'void artinya fungsi ini tidak mengembalikan nilai.',
      },
      {
        code: '    std::cout << "Halo!";',
        note: 'Isi fungsi: mencetak satu kata.',
      },
      {
        code: '}',
        note: 'Akhir dari fungsi sapa.',
      },
      {
        code: 'int main() {',
        note: 'Program tetap mulai dari main.',
      },
      {
        code: '    sapa();',
        note: 'Memanggil fungsi sapa supaya jalan.',
      },
      {
        code: '    return 0;',
        note: 'Program selesai dengan baik.',
      },
    ],
  },
]

const ROTATE_MS = 2500
const REDUCE_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/**
 * Mini editor C++ di hero: 3 tab contoh, sorotan baris yang berjalan sendiri
 * tiap ~2,5 detik (berhenti saat kursor diarahkan atau baris diklik).
 */
export default function HeroCodePreview() {
  const reduceMotion = useMediaQuery(REDUCE_MOTION_QUERY)
  const [tabId, setTabId] = useState(TABS[0].id)
  const [activeLine, setActiveLine] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [locked, setLocked] = useState(false)

  const tab = TABS.find((item) => item.id === tabId) ?? TABS[0]
  const rendered = useMemo(
    () => highlightPerLine(tab.lines.map((line) => line.code).join('\n')),
    [tab],
  )

  // Sorotan berpindah sendiri selama tidak di-hover, tidak difokus, dan tidak diklik.
  useEffect(() => {
    if (reduceMotion || hovered || focused || locked) return
    if (tab.lines.length < 2) return
    const timer = window.setInterval(() => {
      setActiveLine((index) => (index + 1) % tab.lines.length)
    }, ROTATE_MS)
    return () => window.clearInterval(timer)
  }, [reduceMotion, hovered, focused, locked, tab])

  const pickTab = (id: string) => {
    setTabId(id)
    setActiveLine(0)
    setLocked(false)
    // Kursor mouse masih berada di atas kartu setelah klik tab, jadi pause-hover
    // dilepas dulu. Pause-hover aktif lagi begitu kursor keluar lalu masuk lagi.
    setHovered(false)
  }

  const note = tab.lines[activeLine]?.note ?? ''

  return (
    <div className="relative">
      {/* Jejak PCB tipis tanpa animasi. Dirender sebelum kartu supaya berada di belakangnya.
          Pada viewBox 460x300, tepi kartu ada di sekitar x 32..428 dan y 29..271, jadi ujung jalur
          yang menyentuh x 8 / 452 dan y 6 / 292 menyembul keluar kartu (±25-30px di desktop). */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 300"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[calc(100%+56px)] w-[calc(100%+32px)] -translate-x-1/2 -translate-y-1/2 select-none sm:h-[calc(100%+76px)] sm:w-[calc(100%+72px)]"
      >
        {/* 4 jalur putih transparan (keluar kiri, kiri bawah, kanan atas, kanan bawah) */}
        <path
          d="M120 96 H56 V60 H8"
          stroke="rgba(255,255,255,0.30)"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M118 204 H70 V238 H34 L8 264"
          stroke="rgba(255,255,255,0.30)"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M330 100 H366 V72 H424 L452 44"
          stroke="rgba(255,255,255,0.30)"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M340 210 H400 V248 H430 L452 270"
          stroke="rgba(255,255,255,0.30)"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        {/* 2 jalur biru muda (keluar atas dan bawah) */}
        <path
          d="M206 108 V74 H246 V44 H168 V6"
          stroke="#EAF2FF"
          strokeOpacity="0.38"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M262 214 V246 H226 V292"
          stroke="#EAF2FF"
          strokeOpacity="0.38"
          strokeWidth="1.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
        {/* 4 titik solder di ujung jalur: 3 putih (0.55) + 1 biru muda (0.65) */}
        <circle cx="8" cy="60" r="2.4" fill="rgba(255,255,255,0.55)" />
        <circle cx="8" cy="264" r="2.4" fill="rgba(255,255,255,0.55)" />
        <circle cx="452" cy="44" r="2.4" fill="rgba(255,255,255,0.55)" />
        <circle cx="168" cy="6" r="2.4" fill="#EAF2FF" fillOpacity="0.65" />
        {/* 2 via ring (stroke tanpa fill) di ujung dua jalur lainnya */}
        <circle
          cx="452"
          cy="270"
          r="3"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.1"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx="226"
          cy="292"
          r="3"
          stroke="#EAF2FF"
          strokeOpacity="0.55"
          strokeWidth="1.1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div
        className="relative overflow-hidden rounded-2xl border border-white/15 bg-code shadow-[0_24px_50px_-24px_rgba(15,23,42,0.85)]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false)
          setLocked(false)
        }}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null))
            setFocused(false)
        }}
      >
        {/* Bar judul + tab */}
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          </span>
          <div
            role="tablist"
            aria-label="Contoh kode C++"
            className="ml-auto flex gap-1"
          >
            {TABS.map((item) => {
              const selected = item.id === tab.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={(event) => {
                    pickTab(item.id)
                    // Klik mouse bikin tombol ini dapat fokus (onFocus kartu -> pause).
                    // Lepas fokusnya supaya sorotan otomatis lanjut jalan setelah ganti tab.
                    // Klik keyboard (detail = 0) dibiarkan tetap fokus.
                    if (event.detail > 0) event.currentTarget.blur()
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-white ${
                    selected
                      ? 'bg-blue-mid text-white'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Baris kode yang bisa diklik. Tinggi tetap supaya kartu tidak melompat saat pindah tab
            (termasuk saat scrollbar horizontal muncul di layar sempit). */}
        <div
          role="tabpanel"
          aria-label={`Contoh kode ${tab.label}`}
          className="h-[196px] overflow-x-auto px-2 py-2 font-mono text-[12.5px] leading-6 scroll-soft"
        >
          {tab.lines.map((_line, index) => {
            const isActive = index === activeLine
            return (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setActiveLine(index)
                  setLocked(true)
                }}
                aria-pressed={isActive}
                className={`flex w-full items-baseline gap-2 rounded-lg px-1.5 py-0.5 text-left transition-colors focus-visible:outline-white ${
                  isActive ? 'bg-blue-mid/35' : 'hover:bg-white/[0.06]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-3 shrink-0 select-none text-right text-[10px] tabular-nums ${
                    isActive ? 'text-blue-soft' : 'text-white/50'
                  }`}
                >
                  {index + 1}
                </span>
                <code className="whitespace-pre text-white/90">
                  {(rendered[index] ?? []).map((segment, i) => (
                    <span key={i} className={segment.className}>
                      {segment.text}
                    </span>
                  ))}
                </code>
              </button>
            )
          })}
        </div>

        {/* Catatan 1 baris untuk baris yang disorot. Tinggi tetap 2 baris teks. */}
        <div className="flex h-12 items-center gap-2 border-t border-white/10 px-3 py-1.5 text-xs leading-snug text-blue-soft">
          <span className="shrink-0 rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/80">
            baris {activeLine + 1}
          </span>
          <span className="line-clamp-2">{note}</span>
        </div>

        {/* Bar output terminal. Semua output tab menempati sel grid yang sama supaya tinggi kartu tidak loncat. */}
        <div className="grid border-t border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[11.5px] leading-snug">
          {TABS.map((item) => {
            const selected = item.id === tab.id
            return (
              <div
                key={item.id}
                aria-hidden={!selected}
                className={`col-start-1 row-start-1 flex min-w-0 items-baseline gap-1.5 transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                  selected ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              >
                <span aria-hidden="true" className="shrink-0 text-blue-soft">
                  &gt;
                </span>
                <span className="min-w-0 break-words text-white/85">
                  {item.output}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

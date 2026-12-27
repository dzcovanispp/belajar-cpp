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
}

/** Contoh kode pendek + arti tiap barisnya (bahasa sesederhana materi). */
const TABS: PreviewTab[] = [
  {
    id: 'output',
    label: 'Output',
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
  }

  const note = tab.lines[activeLine]?.note ?? ''

  return (
    <div className="relative">
      {/* Chip simbol kecil mengambang pelan (diam kalau gerakan dimatikan) */}
      <span
        aria-hidden="true"
        className="float-chip pointer-events-none absolute -left-2 -top-3 z-10 rounded-lg border border-white/20 bg-white/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm sm:-left-5 sm:top-2"
      >
        {'{ }'}
      </span>
      <span
        aria-hidden="true"
        style={{ animationDelay: '0.9s' }}
        className="float-chip pointer-events-none absolute -right-1 top-10 z-10 rounded-lg border border-white/20 bg-white/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm sm:-right-5"
      >
        {'<<'}
      </span>
      <span
        aria-hidden="true"
        style={{ animationDelay: '1.8s' }}
        className="float-chip pointer-events-none absolute -left-1 bottom-12 z-10 rounded-lg border border-white/20 bg-white/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm sm:-left-6"
      >
        int
      </span>
      <span
        aria-hidden="true"
        style={{ animationDelay: '2.6s' }}
        className="float-chip pointer-events-none absolute -bottom-3 right-6 z-10 rounded-lg border border-white/20 bg-white/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm sm:right-10"
      >
        ;
      </span>

      <div
        className="overflow-hidden rounded-2xl border border-white/15 bg-code shadow-[0_24px_50px_-24px_rgba(15,23,42,0.85)]"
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
                  onClick={() => pickTab(item.id)}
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

        {/* Baris kode yang bisa diklik */}
        <div
          role="tabpanel"
          aria-label={`Contoh kode ${tab.label}`}
          className="overflow-x-auto px-2 py-2 font-mono text-[12.5px] leading-6 scroll-soft"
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

        {/* Catatan 1 baris untuk baris yang disorot */}
        <div className="flex min-h-10 items-center gap-2 border-t border-white/10 px-3 py-1.5 text-xs leading-snug text-blue-soft">
          <span className="shrink-0 rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/80">
            baris {activeLine + 1}
          </span>
          <span>{note}</span>
        </div>
      </div>
    </div>
  )
}

/** Rapikan teks jawaban: buang spasi berlebih di ujung & tengah. */
export function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ')
}

/** Bandingkan kode tanpa peduli spasi, baris kosong, atau indentasi.
 *  Spasi di dalam tanda kutip (mis. " " vs "") tetap dihitung karena mengubah isi teks,
 *  begitu juga spasi yang memisahkan dua kata kode (mis. int main vs intmain). */
export function compactCode(value: string): string {
  const isWordChar = (c: string) => /[A-Za-z0-9_$]/.test(c)
  let out = ''
  let i = 0
  while (i < value.length) {
    const ch = value[i]
    // Salin literal teks/karakter apa adanya sampai tanda penutupnya.
    if (ch === '"' || ch === "'") {
      out += ch
      i += 1
      while (i < value.length) {
        const c = value[i]
        out += c
        i += 1
        if (c === '\\' && i < value.length) {
          out += value[i]
          i += 1
          continue
        }
        if (c === ch) break
      }
      continue
    }
    // Spasi hanya berarti kalau memisahkan dua kata kode (huruf/angka/garis bawah).
    if (/\s/.test(ch)) {
      let j = i
      while (j < value.length && /\s/.test(value[j])) j += 1
      const before = out[out.length - 1] ?? ''
      const after = value[j] ?? ''
      if (isWordChar(before) && isWordChar(after)) out += ' '
      i = j
      continue
    }
    out += ch
    i += 1
  }
  return out
}

/** Cocokkan regex tanpa bikin build error kalau polanya salah tulis. */
export function matchesPattern(
  value: string,
  pattern: string,
  flags = '',
): boolean {
  try {
    return new RegExp(pattern, flags).test(value)
  } catch {
    return false
  }
}

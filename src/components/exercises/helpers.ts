/** Rapikan teks jawaban: buang spasi berlebih di ujung & tengah. */
export function normalizeText(value: string): string {
  return value.trim().replace(/\s+/g, ' ')
}

/** Bandingkan kode tanpa peduli spasi, baris kosong, atau indentasi. */
export function compactCode(value: string): string {
  return value.replace(/\s+/g, '')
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

/** Direções cardinais na ordem das faixas de 45° (§2.6). */
const CARDINALS = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'] as const

export type CardinalDirection = (typeof CARDINALS)[number]

/**
 * Converte graus (0–360) para direção cardinal conforme §2.6.
 *
 * Faixas (limite inferior inclusivo, superior exclusivo, com wrap em N):
 * - N:  [0, 22.5) ∪ [337.5, 360]
 * - NE: [22.5, 67.5)
 * - E:  [67.5, 112.5)
 * - SE: [112.5, 157.5)
 * - S:  [157.5, 202.5)
 * - SO: [202.5, 247.5)
 * - O:  [247.5, 292.5)
 * - NO: [292.5, 337.5)
 */
export function getWindCardinal(degrees: number): CardinalDirection {
  const normalized = ((degrees % 360) + 360) % 360
  const index = Math.floor((normalized + 22.5) / 45) % 8
  return CARDINALS[index]
}

/**
 * Formato de exibição `{graus}° ({cardinal})` — ex: `277° (O)`.
 */
export function formatWindDirection(degrees: number): string {
  const rounded = Math.round(degrees)
  return `${rounded}° (${getWindCardinal(degrees)})`
}

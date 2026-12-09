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
 * 
 *  1 - Garante um valor entre 0 e 360 (mesmo com negativo ou > 360).
    Ex.: -10 → 350, 722 → 2.
    2 - normaliza → soma 22.5 → divide por 45 → pega o inteiro → usa como índice no array de cardinais.
 */
export function getWindCardinal(degrees: number): CardinalDirection {
  const normalized = ((degrees % 360) + 360) % 360// 1
  const index = Math.floor((normalized + 22.5) / 45) % 8 //2
  return CARDINALS[index]
}

/**
 * Formato de exibição `{graus}° ({cardinal})` — ex: `277° (O)`.
 */
export function formatWindDirection(degrees: number): string {
  const rounded = Math.round(degrees)
  return `${rounded}° (${getWindCardinal(degrees)})`
}

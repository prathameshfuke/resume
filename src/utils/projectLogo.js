// Fallback mark for projects without a logo: initials on a banded-planet palette (same family as the landing page worlds).
const PALETTE = [
  ['#5a2412', '#e0915a'],
  ['#16283c', '#a9c8de'],
  ['#4d3610', '#ecc77e'],
  ['#3f171c', '#cf8070'],
  ['#0f3232', '#76b8ac'],
  ['#241c38', '#a593cc'],
]

export function monogram(title) {
  let h = 0
  for (const c of title) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const [dark, light] = PALETTE[h % PALETTE.length]
  const letters = title.replace(/[^A-Za-z0-9]/g, '').slice(0, 2)
  return { dark, light, letters: letters.charAt(0).toUpperCase() + letters.slice(1).toLowerCase() }
}

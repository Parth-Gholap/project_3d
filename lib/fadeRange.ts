/**
 * Returns a 0–1 opacity value for scroll-driven overlays.
 * Fades IN from inStart→inEnd, holds at 1, fades OUT from outStart→outEnd.
 * All values are scroll progress 0.0–1.0
 */
export function fadeRange(
  progress: number,
  inStart:  number,
  inEnd:    number,
  outStart: number,
  outEnd:   number
): number {
  if (progress <= inStart || progress >= outEnd) return 0
  if (progress >= inEnd   && progress <= outStart) return 1
  if (progress < inEnd)  return (progress - inStart)  / (inEnd   - inStart)
  return 1 - (progress - outStart) / (outEnd - outStart)
}

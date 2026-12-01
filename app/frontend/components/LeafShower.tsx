import { useEffect, type CSSProperties } from 'react'

const LEAF_COUNT = 18
const COLORS = ['var(--forest)', 'var(--moss)', 'var(--correct)']
// Longest leaf delay plus longest fall duration, with a little slack.
const SHOWER_MS = 3200

const leaves = Array.from({ length: LEAF_COUNT }, (_, i) => {
  const direction = i % 2 ? 1 : -1
  return {
    '--x': `${(i * 37 + 7) % 100}%`,
    '--size': `${8 + ((i * 3) % 7)}px`,
    '--delay': `${((i * 7) % 6) * 100}ms`,
    '--duration': `${1800 + ((i * 5) % 8) * 100}ms`,
    '--sway': `${direction * (12 + ((i * 5) % 20))}px`,
    '--spin': `${direction * (120 + ((i * 40) % 240))}deg`,
    '--color': COLORS[i % COLORS.length],
  } as CSSProperties
})

export default function LeafShower({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, SHOWER_MS)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <div className="leaf-shower" aria-hidden="true">
      {leaves.map((style, i) => (
        <span key={i} className="leaf" style={style} />
      ))}
    </div>
  )
}

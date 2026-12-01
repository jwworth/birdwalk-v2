import { useEffect, useState } from 'react'
import type { Location } from '../api'

const SLOW_NOTICE_MS = 3000

export default function CompletionScreen({ location }: { location: Location }) {
  const [slow, setSlow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), SLOW_NOTICE_MS)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="screen completion" role="status">
      <svg className="feather" viewBox="0 0 64 96" aria-hidden="true">
        <path className="vane" pathLength={1} d="M31 74 C 14 64, 12 36, 42 8" />
        <path className="vane" pathLength={1} d="M42 8 C 54 30, 50 58, 33 72" />
        <path className="barb" pathLength={1} d="M33 58 L 22 50" />
        <path className="barb" pathLength={1} d="M36 40 L 47 33" />
        <path className="barb" pathLength={1} d="M35 30 L 25 24" />
        <path className="quill" pathLength={1} d="M30 90 C 31 70, 34 40, 42 8" />
      </svg>
      <h1>Walk complete.</h1>
      <p className="completion-tagline">Five birds. One beautiful place.</p>
      <p className="completion-location">{location.name}, {location.state}</p>
      <p className={slow ? 'completion-wait shown' : 'completion-wait'}>Evaluating your sightings…</p>
    </section>
  )
}

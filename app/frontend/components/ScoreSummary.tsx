import { useEffect, useState } from 'react'
import type { ScoreResult } from '../api'
import ShareButton from './ShareButton'

const REVEAL_INTERVAL_MS = 300

export default function ScoreSummary({ score, shareText }: { score: ScoreResult; shareText: string }) {
  const lastStep = score.rounds.length + 1
  const [step, setStep] = useState(() => (prefersReducedMotion() ? lastStep : 0))
  const scoreRevealed = step >= lastStep

  useEffect(() => {
    if (scoreRevealed) return

    const timer = setInterval(() => setStep((current) => Math.min(current + 1, lastStep)), REVEAL_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [scoreRevealed, lastStep])

  const dotsLabel = score.rounds
    .map((round) => `Bird ${round.position} ${round.correct ? 'correct' : 'incorrect'}`)
    .join(', ')

  return (
    <header className="score-summary">
      <p className="location">{score.location.name}, {score.location.state}</p>
      <p className={scoreRevealed ? 'score' : 'score concealed'}>
        <span className="score-number">{score.correct_count} / {score.round_count}</span> correct
      </p>
      <ol className="result-dots" aria-label={dotsLabel}>
        {score.rounds.map((round, index) => (
          <li key={round.id} className={step > index ? (round.correct ? 'correct' : 'incorrect') : 'pending'} />
        ))}
      </ol>
      <ShareButton text={shareText} />
    </header>
  )
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

import type { Challenge, Round } from '../api'
import BirdPhoto from './BirdPhoto'

type Props = {
  challenge: Challenge
  round: Round
  answeredCount: number
  finalChoiceId?: number
  onAnswer: (roundId: number, birdId: number) => void
}

export default function GameScreen({ challenge, round, answeredCount, finalChoiceId, onAnswer }: Props) {
  const total = challenge.rounds.length
  const finished = finalChoiceId !== undefined
  const doneCount = finished ? answeredCount + 1 : answeredCount

  return (
    <section className={finished ? 'screen game leaving' : 'screen game'}>
      <header className="game-header">
        <p className="location">
          {challenge.location.name}, {challenge.location.state}
        </p>
        {challenge.season && <p className="season">{challenge.season}</p>}
        <p className="progress-label">Bird {answeredCount + 1} of {total}</p>
        <ol className="progress" aria-hidden="true">
          {challenge.rounds.map((r, index) => (
            <li key={r.id} className={index < doneCount ? 'done' : index === doneCount ? 'current' : ''} />
          ))}
        </ol>
      </header>

      <BirdPhoto
        key={round.id}
        photo={round.photo}
        alt={`Bird ${answeredCount + 1} of ${total} to identify`}
        hideCredit
      />

      <h2 className="prompt">Which bird is this?</h2>
      <div className={finished ? 'choices answered' : 'choices'}>
        {round.choices.map((choice) => (
          <button
            key={`${round.id}-${choice.id}`}
            type="button"
            className={choice.id === finalChoiceId ? 'selected' : undefined}
            disabled={finished}
            onClick={() => onAnswer(round.id, choice.id)}
          >
            {choice.common_name}
          </button>
        ))}
      </div>
    </section>
  )
}

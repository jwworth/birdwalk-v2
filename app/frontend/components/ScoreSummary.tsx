import {useCallback, useEffect, useState} from 'react';
import type {ScoreResult} from '../api';
import {prefersReducedMotion} from '../motion';
import LeafShower from './LeafShower';
import ShareButton from './ShareButton';

const REVEAL_INTERVAL_MS = 300;

export default function ScoreSummary({
  score,
  shareText,
}: {
  score: ScoreResult;
  shareText: string;
}) {
  const lastStep = score.rounds.length + 1;
  const [reducedMotion] = useState(prefersReducedMotion);
  const [step, setStep] = useState(reducedMotion ? lastStep : 0);
  const [celebrated, setCelebrated] = useState(false);
  const scoreRevealed = step >= lastStep;
  const perfect = score.correct_count === score.round_count;
  const celebrating = perfect && scoreRevealed && !reducedMotion && !celebrated;
  const finishCelebration = useCallback(() => setCelebrated(true), []);

  useEffect(() => {
    if (scoreRevealed) return;

    const timer = setInterval(
      () => setStep((current) => Math.min(current + 1, lastStep)),
      REVEAL_INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, [scoreRevealed, lastStep]);

  const dotsLabel = score.rounds
    .map(
      (round) =>
        `Bird ${round.position} ${round.correct ? 'correct' : 'incorrect'}`,
    )
    .join(', ');

  return (
    <header className="score-summary">
      <p className="location">
        {score.location.name}, {score.location.state}
      </p>
      <p className={scoreRevealed ? 'score' : 'score concealed'}>
        <span className="score-number">
          {score.correct_count} / {score.round_count}
        </span>{' '}
        correct
      </p>
      <ol className="result-dots" aria-label={dotsLabel}>
        {score.rounds.map((round, index) => (
          <li
            key={round.id}
            className={
              step > index
                ? round.correct
                  ? 'correct'
                  : 'incorrect'
                : 'pending'
            }
          />
        ))}
      </ol>
      <ShareButton text={shareText} />
      <a href="/" className="play-again">
        Play again
      </a>
      {celebrating && <LeafShower onDone={finishCelebration} />}
    </header>
  );
}

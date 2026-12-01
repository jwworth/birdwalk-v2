import { useRef, useState } from 'react'
import { fetchToday, submitScore, type Answer, type Challenge, type ScoreResult } from './api'
import CompletionScreen from './components/CompletionScreen'
import GameScreen from './components/GameScreen'
import HomeScreen from './components/HomeScreen'
import ResultsScreen from './components/ResultsScreen'
import ScoringScreen from './components/ScoringScreen'
import { prefersReducedMotion } from './motion'

// Must cover the final-answer highlight and fade-out in application.css.
const LEAVE_MS = 550
const COMPLETION_HOLD_MS = 800
const REDUCED_MOTION_HOLD_MS = 1000

type GameState =
  | { screen: 'home'; status: 'idle' | 'loading' | 'error'; error?: string }
  | { screen: 'playing'; challenge: Challenge; answers: Answer[] }
  | { screen: 'finishing'; challenge: Challenge; answers: Answer[]; phase: 'leaving' | 'celebrating' }
  | { screen: 'scoring'; challenge: Challenge; answers: Answer[]; status: 'submitting' | 'error'; error?: string }
  | { screen: 'complete'; challenge: Challenge; answers: Answer[]; score: ScoreResult }

export default function App() {
  const [state, setState] = useState<GameState>({ screen: 'home', status: 'idle' })
  // Clicks can arrive before React re-renders, so state alone can't prevent a second submission.
  const scoring = useRef(false)

  async function play() {
    setState({ screen: 'home', status: 'loading' })
    try {
      const challenge = await fetchToday()
      setState({ screen: 'playing', challenge, answers: [] })
    } catch (error) {
      setState({ screen: 'home', status: 'error', error: messageFor(error) })
    }
  }

  async function finish(challenge: Challenge, answers: Answer[]) {
    if (scoring.current) return
    scoring.current = true

    const reducedMotion = prefersReducedMotion()
    const outcome: Promise<{ score: ScoreResult } | { error: unknown }> = submitScore(challenge.id, answers).then(
      (score) => ({ score }),
      (error) => ({ error }),
    )

    if (!reducedMotion) {
      setState({ screen: 'finishing', challenge, answers, phase: 'leaving' })
      await delay(LEAVE_MS)
    }
    setState({ screen: 'finishing', challenge, answers, phase: 'celebrating' })
    await delay(reducedMotion ? REDUCED_MOTION_HOLD_MS : COMPLETION_HOLD_MS)

    const result = await outcome
    if ('score' in result) {
      setState({ screen: 'complete', challenge, answers, score: result.score })
    } else {
      scoring.current = false
      setState({ screen: 'scoring', challenge, answers, status: 'error', error: messageFor(result.error) })
    }
  }

  async function score(challenge: Challenge, answers: Answer[]) {
    if (scoring.current) return
    scoring.current = true

    setState({ screen: 'scoring', challenge, answers, status: 'submitting' })
    try {
      const result = await submitScore(challenge.id, answers)
      setState({ screen: 'complete', challenge, answers, score: result })
    } catch (error) {
      scoring.current = false
      setState({ screen: 'scoring', challenge, answers, status: 'error', error: messageFor(error) })
    }
  }

  function answer(roundId: number, birdId: number) {
    if (state.screen !== 'playing') return

    const { challenge, answers } = state
    if (challenge.rounds[answers.length]?.id !== roundId) return

    const nextAnswers = [...answers, { round_id: roundId, bird_id: birdId }]
    if (nextAnswers.length === challenge.rounds.length) {
      finish(challenge, nextAnswers)
    } else {
      setState({ screen: 'playing', challenge, answers: nextAnswers })
    }
  }

  return <main>{renderScreen()}</main>

  function renderScreen() {
    switch (state.screen) {
      case 'home':
        return (
          <HomeScreen
            loading={state.status === 'loading'}
            error={state.error}
            onPlay={play}
          />
        )
      case 'playing':
        return (
          <GameScreen
            challenge={state.challenge}
            round={state.challenge.rounds[state.answers.length]}
            answeredCount={state.answers.length}
            onAnswer={answer}
          />
        )
      case 'finishing': {
        const { challenge, answers } = state
        if (state.phase === 'celebrating') return <CompletionScreen location={challenge.location} />

        return (
          <GameScreen
            challenge={challenge}
            round={challenge.rounds[answers.length - 1]}
            answeredCount={answers.length - 1}
            finalChoiceId={answers[answers.length - 1].bird_id}
            onAnswer={answer}
          />
        )
      }
      case 'scoring':
        return (
          <ScoringScreen
            location={state.challenge.location}
            status={state.status}
            error={state.error}
            onRetry={() => score(state.challenge, state.answers)}
          />
        )
      case 'complete':
        return <ResultsScreen score={state.score} challengeDate={state.challenge.date} />
    }
  }
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function messageFor(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.'
}

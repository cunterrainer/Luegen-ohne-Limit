import { useState, type ReactNode } from 'react'
import { ConfirmDialog } from './components/ConfirmDialog'
import { TimerChip } from './components/TimerChip'
import { questionById } from './data/questions'
import { useGame } from './game/GameProvider'
import { continueScreen, type ScreenName } from './game/navigation'
import { remainingQuestions } from './domain/deck'
import type { Difficulty } from './domain/types'
import { DifficultyScreen } from './screens/DifficultyScreen'
import { EmptyDeckScreen } from './screens/EmptyDeckScreen'
import { HomeScreen } from './screens/HomeScreen'
import { QuestionScreen } from './screens/QuestionScreen'
import { RecoveryScreen } from './screens/RecoveryScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { TimerScreen } from './screens/TimerScreen'
import { UpdatePrompt } from './pwa/UpdatePrompt'

export function App() {
  const gameApi = useGame()
  const { hydrated, game, storageProblem, persistFailed, progress, startNewGame, draw } = gameApi
  const [screen, setScreen] = useState<ScreenName>('home')
  const [confirming, setConfirming] = useState(false)
  const [emptyDifficulty, setEmptyDifficulty] = useState<Difficulty>('easy')

  if (!hydrated) {
    return (
      <Frame>
        <p className="mt-16 text-lg">Wird geladen…</p>
      </Frame>
    )
  }

  function requestNewGame() {
    if (game && progress) {
      setConfirming(true)
      return
    }
    beginNewGame()
  }

  function beginNewGame() {
    startNewGame()
    setConfirming(false)
    setScreen('difficulty')
  }

  function drawDifficulty(difficulty: Difficulty) {
    const result = draw(difficulty)
    if (result.status === 'exhausted') {
      setEmptyDifficulty(difficulty)
      setScreen('empty')
      return
    }
    setScreen('question')
  }

  const question = questionById(game?.currentQuestionId)
  const visibleScreen: ScreenName = (screen === 'question' || screen === 'timer') && !question ? 'difficulty' : screen

  return (
    <Frame>
      {game && game.timer.status === 'running' && game.timer.deadlineAt != null && visibleScreen !== 'timer' ? (
        <TimerChip deadlineAt={game.timer.deadlineAt} onOpen={() => setScreen('timer')} />
      ) : null}

      {storageProblem && visibleScreen === 'home' ? (
        <RecoveryScreen reason={storageProblem} onNewGame={beginNewGame} onSettings={() => setScreen('settings')} />
      ) : null}

      {!storageProblem && visibleScreen === 'home' ? (
        <HomeScreen
          canContinue={game != null}
          persistFailed={persistFailed}
          onNewGame={requestNewGame}
          onContinue={() => game && setScreen(continueScreen(game))}
          onSettings={() => setScreen('settings')}
        />
      ) : null}

      {visibleScreen === 'settings' ? (
        <SettingsScreen onBack={() => setScreen('home')} onNewGame={requestNewGame} />
      ) : null}

      {visibleScreen === 'difficulty' && game ? (
        <DifficultyScreen game={game} onBack={() => setScreen('home')} onSettings={() => setScreen('settings')} onDraw={drawDifficulty} />
      ) : null}

      {visibleScreen === 'question' && question && game ? (
        <QuestionScreen
          question={question}
          remaining={remainingQuestions(game, question.difficulty).length}
          onChallenge={() => setScreen('timer')}
          onNext={() => drawDifficulty(question.difficulty)}
          onDifficulty={() => setScreen('difficulty')}
          onHome={() => setScreen('home')}
        />
      ) : null}

      {visibleScreen === 'timer' && question && game ? (
        <TimerScreen
          question={question}
          timer={game.timer}
          onBack={() => setScreen('question')}
          onAnswerCount={gameApi.setAnswerCount}
          onClearAnswerCount={gameApi.clearAnswerCount}
          onStart={gameApi.startTimer}
          onPause={gameApi.pauseTimer}
          onResume={gameApi.resumeTimer}
          onReset={gameApi.resetTimer}
        />
      ) : null}

      {visibleScreen === 'empty' ? (
        <EmptyDeckScreen
          difficulty={emptyDifficulty}
          onChooseDifficulty={() => setScreen('difficulty')}
          onShowLastCard={question ? () => setScreen('question') : null}
        />
      ) : null}

      {confirming ? (
        <ConfirmDialog
          title="Neues Spiel?"
          body="Alle gezogenen Karten, die aktuelle Frage und die laufende Zeit werden gelöscht."
          confirmLabel="Neues Spiel"
          onConfirm={beginNewGame}
          onCancel={() => setConfirming(false)}
        />
      ) : null}
      <UpdatePrompt />
    </Frame>
  )
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      {children}
    </div>
  )
}

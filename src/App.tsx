import { useState, type ReactNode } from 'react'
import { ConfirmDialog } from './components/ConfirmDialog'
import { TurnOrder } from './components/TurnOrder'
import { InfoSheet } from './components/InfoSheet'
import { helpContent, type HelpId } from './content/help'
import { TimerChip } from './components/TimerChip'
import { questionById } from './data/questions'
import { useGame } from './game/GameProvider'
import { usePlayers } from './game/usePlayers'
import { continueScreen, type ScreenName } from './game/navigation'
import { useLanguage } from './i18n/LanguageProvider'
import { remainingQuestions } from './domain/deck'
import { MIN_PLAYERS_FOR_ORDER, nextStarter, orderFor } from './domain/players'
import type { Difficulty } from './domain/types'
import { DifficultyScreen } from './screens/DifficultyScreen'
import { EmptyDeckScreen } from './screens/EmptyDeckScreen'
import { HomeScreen } from './screens/HomeScreen'
import { InstructionsScreen } from './screens/InstructionsScreen'
import { PlayersScreen } from './screens/PlayersScreen'
import { QuestionScreen } from './screens/QuestionScreen'
import { RecoveryScreen } from './screens/RecoveryScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { TimerScreen } from './screens/TimerScreen'
import { UpdatePrompt } from './pwa/UpdatePrompt'
import { useSwipeBack } from './pwa/useSwipeBack'

export function App() {
  const { language, t } = useLanguage()
  const gameApi = useGame()
  const { hydrated, game, storageProblem, persistFailed, progress, startNewGame, draw } = gameApi
  const { players, add, remove, reorder, chooseStarter, changeStarter, undoChange } = usePlayers()
  const [screen, setScreen] = useState<ScreenName>('home')
  const [guideReturn, setGuideReturn] = useState<ScreenName>('home')
  const [infoOpen, setInfoOpen] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [emptyDifficulty, setEmptyDifficulty] = useState<Difficulty>('easy')

  const question = questionById(game?.currentQuestionId, language)
  const visibleScreen: ScreenName = (screen === 'question' || screen === 'timer') && !question ? 'difficulty' : screen

  const backTarget: (() => void) | null = (() => {
    if (confirming || infoOpen) return null
    switch (visibleScreen) {
      case 'difficulty':
      case 'settings':
      case 'players':
        return () => setScreen('home')
      case 'question':
      case 'empty':
        return () => setScreen('difficulty')
      case 'timer':
        return () => setScreen('question')
      case 'instructions':
        return () => setScreen(guideReturn)
      default:
        return null
    }
  })()
  useSwipeBack(backTarget)

  if (!hydrated) {
    return (
      <Frame onInfo={() => setInfoOpen(true)}>
        <p className="mt-16 text-lg">{t.loading}</p>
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

  function drawDifficulty(difficulty: Difficulty, swapped = false) {
    const result = draw(difficulty)
    if (result.status === 'exhausted') {
      setEmptyDifficulty(difficulty)
      setScreen('empty')
      return
    }
    const { gameId } = result.state
    const starter = players.names.length >= MIN_PLAYERS_FOR_ORDER ? nextStarter(players, gameId, swapped) : null
    if (starter) chooseStarter(gameId, result.question.id, starter)
    setScreen('question')
  }

  const helpId: HelpId = storageProblem && visibleScreen === 'home' ? 'recovery' : visibleScreen
  const help = helpContent[language].pageHelp[helpId]

  function openGuide() {
    if (visibleScreen !== 'instructions') setGuideReturn(visibleScreen)
    setInfoOpen(false)
    setScreen('instructions')
  }

  return (
    <Frame onInfo={() => setInfoOpen(true)}>
      {game && visibleScreen !== 'timer' && (game.timer.status === 'running' || game.timer.status === 'finished') ? (
        <TimerChip
          deadlineAt={game.timer.status === 'running' ? game.timer.deadlineAt : null}
          onOpen={() => setScreen('timer')}
        />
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
          onGuide={openGuide}
          onPlayers={() => setScreen('players')}
        />
      ) : null}

      {visibleScreen === 'settings' ? (
        <SettingsScreen onBack={() => setScreen('home')} onNewGame={requestNewGame} />
      ) : null}

      {visibleScreen === 'players' ? (
        <PlayersScreen names={players.names} onAdd={add} onRemove={remove} onReorder={reorder} onBack={() => setScreen('home')} />
      ) : null}

      {visibleScreen === 'difficulty' && game ? (
        <DifficultyScreen game={game} onBack={() => setScreen('home')} onSettings={() => setScreen('settings')} onDraw={(difficulty) => drawDifficulty(difficulty)} />
      ) : null}

      {visibleScreen === 'question' && question && game ? (
        <QuestionScreen
          question={question}
          remaining={remainingQuestions(game, question.difficulty).length}
          turnOrder={
            players.names.length >= MIN_PLAYERS_FOR_ORDER ? (
              <TurnOrder
                key={`turns-${question.id}`}
                names={players.names}
                order={orderFor(players, game.gameId, question.id)}
                onChoose={(name) => changeStarter(game.gameId, question.id, name)}
                onUndo={undoChange}
              />
            ) : null
          }
          onChallenge={() => setScreen('timer')}
          onDifficulty={() => setScreen('difficulty')}
          onHome={() => setScreen('home')}
          onNext={() => drawDifficulty(question.difficulty, true)}
        />
      ) : null}

      {visibleScreen === 'timer' && question && game ? (
        <TimerScreen
          question={question}
          timer={game.timer}
          onBack={() => setScreen('question')}
          onAnswerCount={gameApi.setAnswerCount}
          onStart={gameApi.startTimer}
          onPause={gameApi.pauseTimer}
          onResume={gameApi.resumeTimer}
          onReset={gameApi.resetTimer}
          onContinue={() => {
            gameApi.clearTimer()
            setScreen('difficulty')
          }}
        />
      ) : null}

      {visibleScreen === 'empty' ? (
        <EmptyDeckScreen
          difficulty={emptyDifficulty}
          onChooseDifficulty={() => setScreen('difficulty')}
          onShowLastCard={question ? () => setScreen('question') : null}
        />
      ) : null}

      {visibleScreen === 'instructions' ? <InstructionsScreen onBack={() => setScreen(guideReturn)} /> : null}

      {confirming ? (
        <ConfirmDialog
          title={t.confirmNewGame.title}
          body={t.confirmNewGame.body}
          confirmLabel={t.confirmNewGame.confirm}
          onConfirm={beginNewGame}
          onCancel={() => setConfirming(false)}
        />
      ) : null}
      {infoOpen ? (
        <InfoSheet
          title={help.title}
          paragraphs={help.paragraphs}
          onClose={() => setInfoOpen(false)}
          onOpenGuide={visibleScreen === 'instructions' ? null : openGuide}
        />
      ) : null}
      <UpdatePrompt />
    </Frame>
  )
}

function Frame({ children, onInfo }: { children: ReactNode; onInfo: () => void }) {
  const { t } = useLanguage()
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="mb-3 flex justify-end">
        <button
          type="button"
          aria-label={t.pageNotes}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line font-display text-xl leading-none"
          onClick={onInfo}
        >
          i
        </button>
      </div>
      {children}
    </div>
  )
}

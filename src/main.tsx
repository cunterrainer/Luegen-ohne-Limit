import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { GameProvider } from './game/GameProvider'
import { ThemeProvider } from './theme/ThemeProvider'
import './index.css'

const root = document.querySelector('#root')
if (!root) throw new Error('Root element missing')

createRoot(root).render(
  <StrictMode>
    <ThemeProvider>
      <GameProvider>
        <App />
      </GameProvider>
    </ThemeProvider>
  </StrictMode>,
)

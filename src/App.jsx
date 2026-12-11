/**
 * The whole app is one scrolling page: the game fills the first screen, the info
 * section and footer sit below the fold. No router by design.
 * Layer: App (composes features).
 */
import { GameWindow } from '@/features/game/index.js'
import { Footer, InfoSection } from '@/features/info/index.js'

export default function App() {
  return (
    <>
      <GameWindow />
      <InfoSection />
      <Footer />
    </>
  )
}

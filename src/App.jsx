import { MotionConfig } from 'framer-motion'
import { JourneyProvider } from './context/JourneyContext.jsx'
import { MusicProvider } from './context/MusicContext.jsx'
import Entrance from './components/layout/Entrance.jsx'
import Navigation from './components/layout/Navigation.jsx'
import PageTurn from './components/layout/PageTurn.jsx'
import { useTapHearts } from './hooks/useTapHearts.js'
import Invitation from './components/sections/Invitation.jsx'
import Apology from './components/sections/Apology.jsx'
import MyHeart from './components/sections/MyHeart.jsx'
import Reasons from './components/sections/Reasons.jsx'
import Universe from './components/sections/Universe.jsx'
import NamesInStars from './components/sections/NamesInStars.jsx'
import IfYouWereHere from './components/sections/IfYouWereHere.jsx'
import Promises from './components/sections/Promises.jsx'
import OpenWhen from './components/sections/OpenWhen.jsx'
import BloomingGarden from './components/sections/BloomingGarden.jsx'
import Forever from './components/sections/Forever.jsx'
import LastLetter from './components/sections/LastLetter.jsx'

export default function App() {
  useTapHearts()

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
      <MusicProvider>
        <JourneyProvider>
          <Entrance />
          <Navigation />
          <main className="overflow-x-clip">
            <Invitation />
            <Apology />
            <MyHeart />
            <Reasons />
            <Universe />
            <NamesInStars />
            <IfYouWereHere />
            <Promises />
            <OpenWhen />
            <BloomingGarden />
            <Forever />
            <LastLetter />
          </main>
          <PageTurn />
        </JourneyProvider>
      </MusicProvider>
    </MotionConfig>
  )
}

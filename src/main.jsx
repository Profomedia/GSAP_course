import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import GsapTo from './pages/GsapTo.jsx'
import GsapFromTo from './pages/GsapFromTo.jsx'
import GsapTimeline from './pages/GsapTimeline.jsx'
import GsapStagger from './pages/GsapStagger.jsx'
import GsapScrollTrigger from './pages/GsapScrollTrigger.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GsapTo />
    <GsapFromTo />
    <GsapTimeline />
    <GsapStagger />
    <GsapScrollTrigger/>
  </StrictMode>,
)

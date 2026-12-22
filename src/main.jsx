import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/playfair-display/index.css'
import '@fontsource-variable/lora/index.css'
import '@fontsource-variable/dm-sans/index.css'
import '@fontsource/great-vibes/index.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

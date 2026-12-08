import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@astryxdesign/core/astryx.css'
import '@astryxdesign/theme-neutral/theme.css'
import './styles/tailwind-upstream.css'
import App from './App'
import './styles.css'
import './landing.css'
import './studio/studioKit.css'

if (typeof document !== 'undefined') {
  const syncDarkClass = () => {
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light'
    document.documentElement.classList.toggle('dark', isDark)
  }
  syncDarkClass()
  new MutationObserver(syncDarkClass).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)

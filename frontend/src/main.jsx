import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Google Analytics 4 loader. The Founder-confirmed measurement ID below is
// public client-side config (it ships in page source on every GA site) and
// can be overridden at build time via VITE_GA_MEASUREMENT_ID
// (see frontend/.env.example).
const DEFAULT_GA_MEASUREMENT_ID = 'G-P7EMQD2DYG'

function loadGoogleAnalytics() {
  const measurementId = (
    import.meta.env.VITE_GA_MEASUREMENT_ID || DEFAULT_GA_MEASUREMENT_ID
  ).trim()
  if (!measurementId) return
  if (!/^G-[A-Z0-9]{6,}$/i.test(measurementId)) return
  if (typeof window === 'undefined' || window.__untappedrpmGaLoaded) return
  window.__untappedrpmGaLoaded = true

  window.dataLayer = window.dataLayer || []
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments)
    }
  window.gtag('js', new Date())
  window.gtag('config', measurementId)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
  document.head.appendChild(script)
}

// Consent Mode v2: denied by default; GA4 script loads only after consent.
window.dataLayer = window.dataLayer || []
window.gtag = window.gtag || function gtag(){ window.dataLayer.push(arguments) }
window.gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500})
import('./utils/consent.js').then(({hasConsent})=>{
  const start=()=>{ window.gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'}); loadGoogleAnalytics() }
  if(hasConsent()) start()
  window.addEventListener('untappedrpm-consent',e=>{ if(e.detail==='granted') start() })
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

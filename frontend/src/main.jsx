import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.jsx'
import Admin from './Admin.jsx'

const isAdmin = window.location.pathname.startsWith('/admin')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      {isAdmin ? <Admin /> : <App />}
    </HelmetProvider>
  </StrictMode>,
)

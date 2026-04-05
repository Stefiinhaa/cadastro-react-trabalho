import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './listagem.css'
import './formulario.css'
import './header.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

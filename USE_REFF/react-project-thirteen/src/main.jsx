import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Galaxy from './components/galaxy.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
         <App />
  </StrictMode>,
)

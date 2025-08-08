import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { Firebaseprovider } from './context/firebase.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Firebaseprovider>
    <App />

    </Firebaseprovider>
    
    
  </StrictMode>,
)

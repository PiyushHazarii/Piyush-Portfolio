import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { readTheme } from './theme.js'
import './index.css'

// Paint the stored theme before the first frame to avoid a flash of the wrong palette.
document.documentElement.dataset.theme = readTheme()
document.documentElement.style.colorScheme = readTheme()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)

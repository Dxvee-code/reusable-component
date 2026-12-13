import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Dashboard from './Dashboard/Dash.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Dashboard Text="Welcome To the Dashboard" />
    <Dashboard Text="To my Home" />
  </StrictMode>,
)

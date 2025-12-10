import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Col from './Colllapsible.jsx'
// import {NavigationMenuDemo} from './assets/header.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
     {/*<NavigationMenuDemo />*/}
     <Col />
     <App />
  </StrictMode>,
)

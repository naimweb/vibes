import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import Navbar from './components/Navbar.jsx'
import Hero from "./components/Hero.jsx"
import Card from './components/Card.jsx'
import Slider from './components/Slider'
import Video from './components/video.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <Hero />
    <Card />
    <Slider />
    <Video />
    
  </StrictMode>,
)

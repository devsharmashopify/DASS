import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { gsap } from 'gsap'

import Navigation from './components/Navigation'
import Footer from './components/Footer'
import ScrollOrb from './components/ScrollOrb'
import ScrollToTop from './components/ScrollToTop'

import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import WorkPage from './pages/WorkPage'
import ProcessPage from './pages/ProcessPage'
import BlogPage from './pages/BlogPage'
import ContactPage from './pages/ContactPage'

import './App.css'

function App() {
  useEffect(() => {
    gsap.registerEffect({
      name: 'fadeUp',
      effect: (targets, config) => {
        return gsap.fromTo(targets, { opacity: 0, y: config?.y || 30 }, { opacity: 1, y: 0, duration: config?.duration || 0.6, ease: 'power3.out' })
      },
      defaults: { y: 30, duration: 0.6 },
    })
  }, [])

  return (
    <Router>
      <ScrollToTop />
      <ScrollOrb />
      <Navigation />
      
      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  )
}

export default App
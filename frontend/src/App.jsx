import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  // Smooth scroll handler
  const handleScrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      const offset = 80 // navbar height
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  // Monitor scroll to update active nav link
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'about', 'portfolio', 'book']
      const scrollPosition = window.scrollY + 100 // add offset for nav trigger

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break;
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-luxury-cream via-[#EDE7DA] to-[#DFD6C4] text-luxury-brown font-sans flex flex-col">
      {/* NAVBAR */}
      <Navbar activeSection={activeSection} handleScrollTo={handleScrollTo} />

      {/* MAIN CONTENT LANDING */}
      <main className="flex-grow">
        <Home handleScrollTo={handleScrollTo} />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  )
}

export default App

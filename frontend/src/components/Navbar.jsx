import { useState } from 'react'

function Navbar({ activeSection, handleScrollTo }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleNavClick = (id) => {
    setIsMenuOpen(false)
    handleScrollTo(id)
  }

  return (
    <header className="sticky top-0 z-50 bg-luxury-cream/95 backdrop-blur-md border-b border-luxury-accent/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="font-serif text-2xl font-semibold tracking-[0.25em] cursor-pointer hover:opacity-85 transition-opacity"
        >
          REVIVA
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-10">
          {[
            { id: 'home', label: 'HOME' },
            { id: 'services', label: 'SERVICES' },
            { id: 'about', label: 'ABOUT' },
            { id: 'portfolio', label: 'PORTFOLIO' },
            { id: 'book', label: 'BOOK' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`font-serif text-xs tracking-[0.15em] transition-colors duration-200 cursor-pointer ${
                activeSection === item.id 
                  ? 'text-luxury-accent font-semibold underline decoration-luxury-accent decoration-1 underline-offset-4' 
                  : 'text-luxury-brown hover:text-luxury-accent font-medium hover:underline decoration-luxury-accent decoration-1 underline-offset-4'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden flex flex-col items-center justify-center w-10 h-10 text-luxury-brown focus:outline-none z-50 cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          <div className={`w-6 h-0.5 bg-current transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : 'mb-1.5'}`} />
          <div className={`w-6 h-0.5 bg-current transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'mb-1.5'}`} />
          <div className={`w-6 h-0.5 bg-current transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
        </button>
      </div>

      {/* Mobile Dropdown Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 bg-luxury-cream border-b border-luxury-accent/10 shadow-xl animate-slide-down z-40">
          <nav className="flex flex-col py-8 px-6 space-y-6">
            {[
              { id: 'home', label: 'HOME' },
              { id: 'services', label: 'SERVICES' },
              { id: 'about', label: 'ABOUT' },
              { id: 'portfolio', label: 'PORTFOLIO' },
              { id: 'book', label: 'BOOK' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-serif text-left text-sm tracking-[0.2em] py-2 border-b border-luxury-accent/10 cursor-pointer ${
                  activeSection === item.id ? 'text-luxury-accent font-semibold' : 'text-luxury-brown/80'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar

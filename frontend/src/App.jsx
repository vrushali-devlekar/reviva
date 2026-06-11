import { useState, useEffect } from 'react'
import heroImg from './assets/hero_hair.png'
import chicBob from './assets/chic_bob.png'
import wavyBlonde from './assets/wavy_blonde.png'
import flowyBrown from './assets/flowy_brown.png'
import testimonialHair from './assets/testimonial_hair.png'
import studioPortrait from './assets/studio_portrait.png'
import portfolio1 from './assets/portfolio_1.png'
import portfolio2 from './assets/portfolio_2.png'
import portfolio3 from './assets/portfolio_3.png'
import portfolio4 from './assets/portfolio_4.png'
import portfolio5 from './assets/portfolio_5.png'
import portfolio6 from './assets/portfolio_6.png'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  // Smooth scroll handler
  const handleScrollTo = (id) => {
    setIsMenuOpen(false)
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
    <div className="min-h-screen bg-luxury-cream text-luxury-brown font-sans flex flex-col">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-luxury-cream/95 backdrop-blur-md border-b border-luxury-accent/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleScrollTo('home')} 
            className="font-serif text-2xl font-semibold tracking-[0.25em] cursor-pointer hover:opacity-85 transition-opacity"
          >
            LUMIÈRE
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
                onClick={() => handleScrollTo(item.id)}
                className={`font-serif text-xs tracking-[0.15em] transition-colors duration-300 cursor-pointer ${
                  activeSection === item.id 
                    ? 'text-luxury-accent font-semibold luxury-underline-active' 
                    : 'text-luxury-brown/80 hover:text-luxury-accent luxury-underline'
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
                  onClick={() => handleScrollTo(item.id)}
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

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section 
          id="home" 
          className="relative h-[75vh] min-h-[500px] md:h-[85vh] flex items-end justify-start bg-cover bg-center overflow-hidden"
          style={{ backgroundImage: `url(${heroImg})` }}
        >
          {/* Ambient overlay matching the warm brown luxurious grading */}
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-brown/80 via-luxury-brown/50 to-transparent md:bg-luxury-brown/30" />
          
          <div className="relative max-w-7xl mx-auto px-6 sm:px-8 w-full pb-16 md:pb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-8 z-10">
            {/* Title */}
            <div className="animate-fade-in-up">
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-[0.08em] max-w-2xl leading-[1.2]">
                MODERN LUXURY HAIR,<br />NATURALLY YOU.
              </h1>
            </div>

            {/* Action Callout */}
            <div className="animate-fade-in-up delay-200">
              <button 
                onClick={() => handleScrollTo('book')}
                className="font-serif text-xs sm:text-sm tracking-[0.2em] text-white hover:text-luxury-accent uppercase border-b border-white hover:border-luxury-accent pb-2 transition duration-300 cursor-pointer w-max"
              >
                BOOK AN APPOINTMENT
              </button>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.25em] text-luxury-brown">
              SERVICES
            </h2>
            <div className="w-12 h-[1px] bg-luxury-accent mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'CHIC',
                img: chicBob,
                desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.'
              },
              {
                title: 'SERVICE',
                img: wavyBlonde,
                desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.'
              },
              {
                title: 'FLOWY',
                img: flowyBrown,
                desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.'
              },
              {
                title: 'TESTIMONIAL',
                img: testimonialHair,
                desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.'
              }
            ].map((service, index) => (
              <div 
                key={index} 
                className="bg-luxury-card flex flex-col group transition-all duration-300 hover:shadow-lg rounded-sm"
              >
                <div className="zoom-image-container aspect-[5/6] w-full">
                  <img 
                    src={service.img} 
                    alt={`${service.title} Hairstyle`}
                    className="zoom-image w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-serif text-lg tracking-[0.15em] font-medium mb-3 text-luxury-brown">
                    {service.title}
                  </h3>
                  <p className="font-sans text-sm text-luxury-brown/70 leading-relaxed font-light mb-6">
                    {service.desc}
                  </p>
                  <button 
                    onClick={() => handleScrollTo('book')}
                    className="font-serif text-xs font-semibold tracking-wider text-luxury-brown border-b border-luxury-brown/20 hover:border-luxury-brown pb-1 w-max transition duration-300 cursor-pointer mt-auto"
                  >
                    LEARN MORE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* THE STUDIO SECTION */}
        <section id="about" className="bg-luxury-studio py-24 px-6 sm:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Studio Image */}
            <div className="lg:col-span-5 zoom-image-container shadow-sm border border-luxury-accent/5">
              <img 
                src={studioPortrait} 
                alt="Lumière Studio interior styling" 
                className="zoom-image w-full h-auto max-h-[550px] object-cover"
                loading="lazy"
              />
            </div>

            {/* Studio Info */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.25em] mb-8 text-luxury-brown">
                THE STUDIO
              </h2>
              
              <div className="space-y-6 font-sans text-sm md:text-base text-luxury-brown/80 font-light leading-relaxed max-w-2xl">
                <p>
                  Derivant of active fluid name agile run. Free conversation processing style along custom workflows. Custom layout dynamic features include layout styles, custom modules.
                </p>
                <p>
                  Exclusive treatments tailored with luxurious care and state of the art techniques. Experience the ultimate hair care standard designed to celebrate your unique identity.
                </p>
              </div>

              <button 
                onClick={() => handleScrollTo('services')}
                className="font-serif text-xs font-semibold tracking-wider text-luxury-brown border-b border-luxury-brown/20 hover:border-luxury-brown pb-1 w-max transition duration-300 cursor-pointer mt-8"
              >
                LEARN MORE
              </button>
            </div>
          </div>
        </section>

        {/* PORTFOLIO SECTION */}
        <section id="portfolio" className="py-24 px-6 sm:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.25em] text-luxury-brown">
              PORTFOLIO
            </h2>
            <div className="w-12 h-[1px] bg-luxury-accent mx-auto mt-4" />
          </div>

          {/* Responsive Collage Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Column 1 (Stacked Short Images) */}
            <div className="flex flex-col gap-6">
              <div className="zoom-image-container aspect-[4/5] bg-luxury-card">
                <img src={portfolio1} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="zoom-image-container aspect-square bg-luxury-card">
                <img src={portfolio5} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
              </div>
            </div>

            {/* Column 2 (Tall Spanning Image) */}
            <div className="zoom-image-container aspect-[3/5] lg:aspect-auto lg:h-full min-h-[350px] bg-luxury-card">
              <img src={portfolio2} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
            </div>

            {/* Column 3 (Stacked Short Images) */}
            <div className="flex flex-col gap-6">
              <div className="zoom-image-container aspect-square bg-luxury-card">
                <img src={portfolio3} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="zoom-image-container aspect-[4/5] bg-luxury-card">
                <img src={portfolio4} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
              </div>
            </div>

            {/* Column 4 (Tall Spanning Image) */}
            <div className="zoom-image-container aspect-[3/5] lg:aspect-auto lg:h-full min-h-[350px] bg-luxury-card">
              <img src={portfolio6} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
            </div>

          </div>
        </section>

        {/* BOOK APPOINTMENT SECTION */}
        <section id="book" className="bg-luxury-studio py-24 px-6 sm:px-8 border-t border-luxury-accent/10">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-light tracking-[0.25em] mb-4 text-luxury-brown">
              BOOK AN APPOINTMENT
            </h2>
            <p className="font-sans text-sm text-luxury-brown/70 font-light mb-10">
              Schedule your Lumière luxury hair experience today. Choose your desired stylist and time.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); alert('Appointment requested successfully!'); }} className="space-y-6 text-left">
              <div>
                <label htmlFor="name" className="block font-serif text-xs tracking-wider mb-2 text-luxury-brown/85">FULL NAME</label>
                <input 
                  type="text" 
                  id="name" 
                  required 
                  className="w-full bg-white border border-luxury-accent/20 px-4 py-3 text-sm focus:outline-none focus:border-luxury-accent transition duration-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block font-serif text-xs tracking-wider mb-2 text-luxury-brown/85">EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    id="email" 
                    required 
                    className="w-full bg-white border border-luxury-accent/20 px-4 py-3 text-sm focus:outline-none focus:border-luxury-accent transition duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block font-serif text-xs tracking-wider mb-2 text-luxury-brown/85">PHONE NUMBER</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required 
                    className="w-full bg-white border border-luxury-accent/20 px-4 py-3 text-sm focus:outline-none focus:border-luxury-accent transition duration-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="service" className="block font-serif text-xs tracking-wider mb-2 text-luxury-brown/85">SELECT SERVICE</label>
                  <select 
                    id="service" 
                    className="w-full bg-white border border-luxury-accent/20 px-4 py-3 text-sm focus:outline-none focus:border-luxury-accent transition duration-300"
                  >
                    <option>Chic Cut & Style</option>
                    <option>Signature Balayage</option>
                    <option>Flowy Luxury Blowout</option>
                    <option>Deep Hydration Treatment</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="date" className="block font-serif text-xs tracking-wider mb-2 text-luxury-brown/85">PREFERRED DATE</label>
                  <input 
                    type="date" 
                    id="date" 
                    required 
                    className="w-full bg-white border border-luxury-accent/20 px-4 py-3 text-sm focus:outline-none focus:border-luxury-accent transition duration-300"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-luxury-brown hover:bg-luxury-accent text-white hover:text-white font-serif text-xs tracking-[0.2em] py-4 transition duration-300 cursor-pointer"
              >
                REQUEST BOOKING
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-luxury-brown text-white py-16 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 font-sans font-light text-sm text-white/70">
          {/* Brand */}
          <div>
            <div className="font-serif text-xl font-medium tracking-[0.25em] text-white mb-4">
              LUMIÈRE
            </div>
            <p className="leading-relaxed">
              Curating high-fashion cuts and luxurious treatments to highlight your natural beauty.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xs tracking-[0.25em] text-white mb-4 uppercase">LOCATION</h4>
            <p className="leading-relaxed">
              123 Avenue de l'Élégance<br />
              Paris, France 75008<br />
              <span className="block mt-2">contact@lumieresalon.com</span>
              <span>+33 (0) 1 23 45 67 89</span>
            </p>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-xs tracking-[0.25em] text-white mb-4 uppercase">HOURS</h4>
            <ul className="space-y-2">
              <li>Monday - Friday: 9:00 AM - 8:00 PM</li>
              <li>Saturday: 9:00 AM - 6:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-xs tracking-[0.25em] text-white mb-4 uppercase">NEWSLETTER</h4>
            <p className="mb-4">Subscribe to receive styling tips and exclusive collection updates.</p>
            <div className="flex border-b border-white/30 focus-within:border-white transition duration-300 pb-1">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-transparent border-none w-full text-xs text-white placeholder-white/40 focus:outline-none"
              />
              <button className="text-white hover:text-luxury-accent transition text-xs tracking-wider cursor-pointer font-serif">JOIN</button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-white/40 font-light gap-4">
          <p>© {new Date().getFullYear()} LUMIÈRE SALON. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white transition">TERMS OF SERVICE</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

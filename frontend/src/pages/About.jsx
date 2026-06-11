import { useState } from 'react'
import studioPortrait from '../assets/studio_portrait.png'
import portfolio1 from '../assets/portfolio_1.png'
import portfolio3 from '../assets/portfolio_3.png'

function About({ handleScrollTo }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "THE STUDIO",
      p1: "Derivant of active fluid name agile run. Free conversation processing style along custom workflows. Custom layout dynamic features include layout styles, custom modules.",
      p2: "Exclusive treatments tailored with luxurious care and state of the art techniques. Experience the ultimate hair care standard designed to celebrate your unique identity.",
      img: studioPortrait,
      alt: "Lumière Studio interior styling"
    },
    {
      title: "OUR PHILOSOPHY",
      p1: "At Reviva, we believe in natural luxury and sustainable beauty. Every treatment is designed to bring out your inner shine using certified organic ingredients and eco-friendly practices.",
      p2: "Our stylists combine high-fashion artistry with wellness, ensuring a relaxing escape that restores your body, mind, and style with personalized salon treatments.",
      img: portfolio1,
      alt: "Reviva beauty philosophy"
    },
    {
      title: "THE EXPERIENCE",
      p1: "From the moment you walk through our doors, you are treated to a personalized luxury consultation. Enjoy artisanal herbal teas while we design your customized look.",
      p2: "Every service includes a signature head massage and customized conditioning treatments tailored specifically for your hair texture and scalp health.",
      img: portfolio3,
      alt: "Reviva salon treatment experience"
    }
  ]

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const activeSlide = slides[currentSlide]

  return (
    <section id="about" className="relative py-24 bg-gradient-to-br from-[#EAE2D2] to-[#DFD6C4] overflow-hidden">
      {/* Ambient glow blob */}
      <div className="absolute -bottom-40 -right-40 w-80 h-80 rounded-full bg-[#ab8e66]/15 blur-[100px] pointer-events-none z-0" />
      
      {/* Absolute Arrows - Top Right */}
      <div className="absolute top-12 right-6 sm:right-12 lg:right-24 z-20 flex space-x-6">
        <button 
          onClick={handlePrev} 
          className="text-luxury-brown/50 hover:text-luxury-accent transition-colors duration-300 p-2 focus:outline-none cursor-pointer group"
          aria-label="Previous slide"
        >
          <svg className="w-8 h-8 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <button 
          onClick={handleNext} 
          className="text-luxury-brown/50 hover:text-luxury-accent transition-colors duration-300 p-2 focus:outline-none cursor-pointer group"
          aria-label="Next slide"
        >
          <svg className="w-8 h-8 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-8">
        
        {/* Left side (Col span 4, offset 1) - Smaller Image Frame with fade key */}
        <div 
          key={`img-${currentSlide}`}
          className="lg:col-span-4 lg:col-start-2 zoom-image-container shadow-md border border-luxury-accent/5 max-w-[320px] mx-auto w-full aspect-[3/4] bg-luxury-card animate-fade-in"
        >
          <img 
            src={activeSlide.img} 
            alt={activeSlide.alt} 
            className="zoom-image w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Right side (Col span 6) - Slider Content with fade key */}
        <div 
          key={`text-${currentSlide}`}
          className="lg:col-span-6 flex flex-col justify-center animate-fade-in"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.25em] mb-8 text-luxury-brown uppercase">
            {activeSlide.title}
          </h2>
          
          <div className="space-y-6 font-sans text-sm md:text-base text-luxury-brown/80 font-light leading-relaxed max-w-xl">
            <p>{activeSlide.p1}</p>
            <p>{activeSlide.p2}</p>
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
  )
}

export default About

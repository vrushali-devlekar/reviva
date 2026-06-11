import heroBg from '../assets/hero_bg_salon.png'
import stylistImg from '../assets/stylist_at_work.png'

function Hero({ handleScrollTo }) {
  // custom blob border radius for organic shape
  const blobStyle = {
    borderRadius: '42% 58% 70% 30% / 45% 45% 55% 55%'
  }

  return (
    <section 
      id="home" 
      className="relative min-h-[600px] lg:h-[85vh] flex items-center justify-center bg-cover bg-center overflow-hidden py-16 lg:py-0"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Dark luxury overlay */}
      <div className="absolute inset-0 bg-[#140f0c]/90 md:bg-[#140f0c]/85" />
      
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Column - Content */}
        <div className="md:col-span-7 flex flex-col justify-center text-white animate-fade-in-up">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide leading-[1.15] mb-6">
            Luxury Hairstyles<br />At Affordable Price
          </h1>
          
          {/* Bullet features */}
          <ul className="space-y-4 mb-8">
            {[
              'Hair Highlights And Lowlights',
              'Colored Highlights',
              'Long Hair Can Go Much Longer'
            ].map((text, idx) => (
              <li key={idx} className="flex items-center gap-3 font-sans text-sm sm:text-base text-white/95 font-light tracking-wide">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-luxury-accent/10 border border-luxury-accent/30 shrink-0">
                  <svg className="w-3 h-3 text-luxury-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {text}
              </li>
            ))}
          </ul>

          {/* Solid Booking Button */}
          <button 
            onClick={() => handleScrollTo('book')}
            className="bg-luxury-accent hover:bg-white text-white hover:text-luxury-brown font-serif text-xs tracking-[0.2em] px-8 py-4 rounded-full transition duration-300 cursor-pointer w-max shadow-md hover:shadow-lg active:scale-95"
          >
            BOOK AN APPOINTMENT
          </button>
        </div>

        {/* Right Column - Blob Image */}
        <div className="md:col-span-5 flex justify-center items-center animate-fade-in-up delay-200">
          <div 
            className="w-full max-w-[360px] aspect-[4/5] bg-luxury-accent p-[3px] shadow-2xl relative"
            style={blobStyle}
          >
            <div 
              className="w-full h-full overflow-hidden bg-luxury-card"
              style={blobStyle}
            >
              <img 
                src={stylistImg} 
                alt="Professional hair stylist blow drying client hair" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero

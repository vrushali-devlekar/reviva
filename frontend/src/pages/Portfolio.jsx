import portfolio1 from '../assets/portfolio_1.png'
import portfolio2 from '../assets/portfolio_2.png'
import portfolio3 from '../assets/portfolio_3.png'
import portfolio4 from '../assets/portfolio_4.png'
import portfolio5 from '../assets/portfolio_5.png'
import portfolio6 from '../assets/portfolio_6.png'

function Portfolio() {
  return (
    <section id="portfolio" className="relative py-16 bg-gradient-to-b from-[#F4EFE3] to-[#EDE7DA] overflow-hidden">
      {/* Ambient glow blob */}
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-[#ab8e66]/15 blur-[100px] pointer-events-none z-0" />
      
      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-serif text-2xl md:text-3xl font-light tracking-[0.25em] text-luxury-brown">
            PORTFOLIO
          </h2>
          <div className="w-12 h-[1px] bg-luxury-accent mx-auto mt-4" />
        </div>

        {/* Compact Responsive Collage Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Column 1 (Stacked Short Images) */}
          <div className="flex flex-col gap-4">
            <div className="zoom-image-container h-36 sm:h-44 bg-luxury-card rounded-sm shadow-sm">
              <img src={portfolio1} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="zoom-image-container h-36 sm:h-44 bg-luxury-card rounded-sm shadow-sm">
              <img src={portfolio5} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
            </div>
          </div>

          {/* Column 2 (Tall Spanning Image) */}
          <div className="zoom-image-container h-[304px] sm:h-[368px] bg-luxury-card rounded-sm shadow-sm">
            <img src={portfolio2} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
          </div>

          {/* Column 3 (Stacked Short Images) */}
          <div className="flex flex-col gap-4">
            <div className="zoom-image-container h-36 sm:h-44 bg-luxury-card rounded-sm shadow-sm">
              <img src={portfolio3} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
            </div>
            <div className="zoom-image-container h-36 sm:h-44 bg-luxury-card rounded-sm shadow-sm">
              <img src={portfolio4} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
            </div>
          </div>

          {/* Column 4 (Tall Spanning Image) */}
          <div className="zoom-image-container h-[304px] sm:h-[368px] bg-luxury-card rounded-sm shadow-sm">
            <img src={portfolio6} alt="Portfolio hairstyle look" className="zoom-image w-full h-full object-cover" loading="lazy" />
          </div>

        </div>
      </div>
    </section>
  )
}

export default Portfolio

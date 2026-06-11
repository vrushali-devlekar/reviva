import chicBob from '../assets/chic_bob.png'
import wavyBlonde from '../assets/wavy_blonde.png'
import flowyBrown from '../assets/flowy_brown.png'
import testimonialHair from '../assets/testimonial_hair.png'

function Services({ handleScrollTo }) {
  const servicesList = [
    {
      title: 'CHIC',
      img: chicBob,
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
      color: 'bg-[#e79284]' // Warm terracotta pink
    },
    {
      title: 'SERVICE',
      img: wavyBlonde,
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
      color: 'bg-[#d99f4d]' // Warm honey gold
    },
    {
      title: 'FLOWY',
      img: flowyBrown,
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
      color: 'bg-[#ded1c5]' // Muted taupe/lavender
    },
    {
      title: 'TESTIMONIAL',
      img: testimonialHair,
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
      color: 'bg-[#866d5b]' // Rich warm brown
    }
  ]

  return (
    <section id="services" className="relative py-24 bg-gradient-to-b from-[#F4EFE3] to-[#EDE7DA] overflow-visible">
      {/* Ambient glow blob */}
      <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-[#ab8e66]/15 blur-[100px] pointer-events-none z-0" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 overflow-visible relative z-10">
        <div className="text-center mb-24">
          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-[0.25em] text-luxury-brown">
            SERVICES
          </h2>
          <div className="w-12 h-[1px] bg-luxury-accent mx-auto mt-4" />
        </div>

        {/* Responsive capsule grid layout - 4 columns on desktop (lg:grid-cols-4) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 gap-y-16">
          {servicesList.map((service, index) => (
            <div 
              key={index} 
              className={`relative flex justify-between items-center h-32 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ${service.color} text-white`}
            >
              {/* Left Column - Content */}
              <div className="w-3/5 pl-6 pr-1 py-3 flex flex-col justify-center">
                <h3 className="font-serif text-sm sm:text-base font-bold tracking-widest mb-2 uppercase">
                  {service.title}
                </h3>
                <button 
                  onClick={() => handleScrollTo('book')}
                  className="bg-white text-luxury-brown hover:bg-luxury-brown hover:text-white font-serif text-[8px] sm:text-[9px] tracking-widest px-4 py-2 rounded-full transition duration-300 cursor-pointer w-max shadow-sm hover:shadow-md active:scale-95"
                >
                  LEARN MORE
                </button>
              </div>

              {/* Right Column - Overflowing Rounded Image */}
              <div className="w-2/5 relative h-full">
                <div className="absolute -top-10 bottom-3 right-3 sm:right-4 w-20 sm:w-24 h-[120px] sm:h-[130px] shadow-lg overflow-hidden rounded-full border-2 border-white z-10 transition-transform duration-500 hover:scale-105">
                  <img 
                    src={service.img} 
                    alt={`${service.title} Hairstyle`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services

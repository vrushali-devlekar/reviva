function Book() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Appointment requested successfully!')
  }

  return (
    <section id="book" className="relative py-24 bg-gradient-to-br from-[#EAE2D2] to-[#DFD6C4] border-t border-luxury-accent/10 overflow-hidden">
      {/* Ambient glow blob */}
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-[#ab8e66]/15 blur-[100px] pointer-events-none z-0" />
      
      <div className="max-w-xl mx-auto text-center px-6 relative z-10">
        <h2 className="font-serif text-3xl font-light tracking-[0.25em] mb-4 text-luxury-brown">
          BOOK AN APPOINTMENT
        </h2>
        {/* <p className="font-sans text-sm text-luxury-brown/70 font-light mb-10">
          Schedule your Reviva luxury hair experience today. Choose your desired stylist and time.
        </p> */}

        <form onSubmit={handleSubmit} className="space-y-6 text-left">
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
  )
}

export default Book

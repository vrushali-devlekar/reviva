function Footer() {
  return (
    <footer className="bg-luxury-brown text-white py-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 font-sans font-light text-sm text-white/70">
        {/* Brand */}
        <div>
          <div className="font-serif text-xl font-medium tracking-[0.25em] text-white mb-4">
            REVIVA
          </div>
          <p className="leading-relaxed">
            Curating high-fashion cuts and luxurious treatments to highlight your natural beauty.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-serif text-xs tracking-[0.25em] text-white mb-4 uppercase">LOCATION</h4>
          <p className="leading-relaxed">
            123 Avenue <br />
            Mumbai, Maharastra, India<br />
            <span className="block mt-2">contact@revivasalon.com</span>
            <span>+91 1234567890</span>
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
        <p>© {new Date().getFullYear()} REVIVA SALON. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition">PRIVACY POLICY</a>
          <a href="#" className="hover:text-white transition">TERMS OF SERVICE</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

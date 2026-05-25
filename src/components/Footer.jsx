const Footer = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/10 text-center md:text-left">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs tracking-widest uppercase">
        <div className="mb-4 md:mb-0">
          &copy; 2024 Lumière Estates. All Rights Reserved.
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-luxury-gold transition-colors">
            Instagram
          </a>
          <a href="#" className="hover:text-luxury-gold transition-colors">
            Linkedin
          </a>
          <a href="#" className="hover:text-luxury-gold transition-colors">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer


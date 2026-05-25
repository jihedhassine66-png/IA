import { useEffect, useState } from 'react'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 px-8 flex justify-between items-center ${
        isScrolled
          ? 'bg-black shadow-lg py-4'
          : 'bg-gradient-to-b from-black/80 to-transparent py-6'
      }`}
    >
      <div className="text-2xl font-serif font-bold tracking-widest text-white">
        LUMIÈRE<span className="text-luxury-gold">.</span>
      </div>
      <div className="hidden md:flex space-x-12 text-sm uppercase tracking-widest font-light">
        <a href="#collection" className="hover:text-luxury-gold transition-colors duration-300">
          Collection
        </a>
        <a href="#about" className="hover:text-luxury-gold transition-colors duration-300">
          The Experience
        </a>
        <a href="#contact" className="hover:text-luxury-gold transition-colors duration-300">
          Concierge
        </a>
      </div>
      <button className="hidden md:block border border-luxury-gold text-luxury-gold px-6 py-2 text-xs uppercase tracking-widest hover:bg-luxury-gold hover:text-black transition-all duration-500">
        Member Login
      </button>
      <button className="md:hidden text-white">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-8 h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>
    </nav>
  )
}

export default Navbar


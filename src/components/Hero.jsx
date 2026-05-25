const Hero = () => {
  return (
    <header className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 w-full h-full bg-hero-pattern bg-cover bg-center animate-slow-zoom"></div>
      <div className="absolute inset-0 bg-black/40 bg-gradient-to-t from-luxury-black via-black/20 to-black/30"></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <p className="text-luxury-gold uppercase tracking-[0.3em] text-sm md:text-base mb-4">
          Beyond Accommodation
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-tight">
          Live the <br />{' '}
          <span className="italic text-luxury-gold-light">Extraordinary</span>
        </h1>
        <p className="font-light text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
          Curated sanctuaries in the world's most coveted locations. Experience
          privacy, prestige, and perfection.
        </p>
        <div>
          <a
            href="#collection"
            className="group relative inline-flex items-center justify-start overflow-hidden px-8 py-4 bg-luxury-gold text-black transition-all duration-300 hover:bg-white"
          >
            <span className="absolute inset-0 w-0 bg-white transition-all duration-[250ms] ease-out group-hover:w-full"></span>
            <span className="relative text-sm font-bold tracking-widest uppercase group-hover:text-black">
              Explore Villas
            </span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
          />
        </svg>
      </div>
    </header>
  )
}

export default Hero


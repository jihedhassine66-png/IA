const Collection = () => {
  const properties = [
    {
      id: 1,
      image:
        'https://images.unsplash.com/photo-1585169595746-31a414233959?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      location: 'Amalfi Coast, Italy',
      name: 'Villa Azure',
      features: '6 Beds | Private Cliffside Beach | Infinity Pool',
      price: '$12,000',
    },
    {
      id: 2,
      image:
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop',
      location: 'Kyoto, Japan',
      name: 'The Obsidian',
      features: 'Zen Garden | Onsen | Personal Chef',
      price: '$9,500',
    },
    {
      id: 3,
      image:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop',
      location: 'Cannes, France',
      name: 'Maison Dorée',
      features: 'Historic Estate | Vineyard | Helipad',
      price: '$18,000',
    },
  ]

  return (
    <section id="collection" className="py-20 bg-luxury-charcoal px-4 md:px-12">
      <div className="flex justify-between items-end mb-16 max-w-7xl mx-auto border-b border-white/10 pb-8">
        <div>
          <h3 className="text-luxury-gold uppercase tracking-widest text-sm mb-2">
            The Collection
          </h3>
          <h2 className="font-serif text-4xl text-white">Curated Estates</h2>
        </div>
        <a
          href="#"
          className="hidden md:block text-white hover:text-luxury-gold transition-colors text-sm tracking-widest border-b border-transparent hover:border-luxury-gold pb-1"
        >
          View All Properties
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {properties.map((property) => (
          <div
            key={property.id}
            className="group relative cursor-pointer h-[500px] overflow-hidden"
          >
            <img
              src={property.image}
              alt={property.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>

            <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-luxury-gold text-xs uppercase tracking-widest mb-2">
                {property.location}
              </p>
              <h3 className="font-serif text-3xl text-white mb-2 group-hover:text-luxury-gold-light transition-colors">
                {property.name}
              </h3>
              <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500 opacity-0 group-hover:opacity-100">
                <p className="text-gray-300 text-sm font-light mb-4">
                  {property.features}
                </p>
                <span className="inline-block border-b border-luxury-gold text-white text-xs uppercase tracking-widest pb-1">
                  View Details
                </span>
              </div>
            </div>
            <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-sm px-4 py-2 text-white font-serif italic">
              {property.price}{' '}
              <span className="text-xs font-sans not-italic text-gray-300">
                / night
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="md:hidden mt-12 text-center">
        <a
          href="#"
          className="text-white hover:text-luxury-gold transition-colors text-sm tracking-widest border-b border-luxury-gold pb-1"
        >
          View All Properties
        </a>
      </div>
    </section>
  )
}

export default Collection


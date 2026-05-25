const Features = () => {
  const features = [
    {
      icon: '✦',
      title: 'Private Jet Access',
      subtitle: 'Seamless Arrival',
    },
    {
      icon: '✦',
      title: 'Michelin Chefs',
      subtitle: 'In-Villa Dining',
    },
    {
      icon: '✦',
      title: '24/7 Concierge',
      subtitle: 'Dedicated Staff',
    },
    {
      icon: '✦',
      title: 'Secure Estates',
      subtitle: 'Total Privacy',
    },
  ]

  return (
    <section className="py-24 bg-luxury-black border-y border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center px-6">
        {features.map((feature, index) => (
          <div key={index} className="space-y-4">
            <div className="text-luxury-gold text-4xl mb-4">{feature.icon}</div>
            <h4 className="font-serif text-xl text-white">{feature.title}</h4>
            <p className="text-xs text-gray-500 uppercase tracking-widest">
              {feature.subtitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features


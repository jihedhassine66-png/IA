import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: 'Buying',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-fixed opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/90 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-serif text-5xl md:text-6xl text-white mb-6">
            Begin Your Journey
          </h2>
          <p className="text-gray-300 font-light mb-8 max-w-md">
            Our portfolio is available exclusively to members and qualified
            guests. Request a private tour or consultation with our estate
            managers.
          </p>
          <div className="flex flex-col space-y-2">
            <span className="text-luxury-gold text-sm tracking-widest">
              DIRECT LINE
            </span>
            <span className="text-white font-serif text-2xl">
              +1 (800) 555-0199
            </span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-md p-10 border border-white/10 shadow-2xl"
        >
          <div className="grid gap-8">
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-600 text-white pb-2 focus:outline-none focus:border-luxury-gold transition-colors"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-600 text-white pb-2 focus:outline-none focus:border-luxury-gold transition-colors"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">
                Interest
              </label>
              <select
                name="interest"
                value={formData.interest}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-600 text-white pb-2 focus:outline-none focus:border-luxury-gold transition-colors"
              >
                <option value="Buying" className="bg-luxury-black">
                  Buying
                </option>
                <option value="Renting" className="bg-luxury-black">
                  Renting
                </option>
                <option value="Private Tour" className="bg-luxury-black">
                  Private Tour
                </option>
              </select>
            </div>
            <button
              type="submit"
              className="mt-4 w-full bg-luxury-gold text-black py-4 font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300"
            >
              Request Private Tour
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact


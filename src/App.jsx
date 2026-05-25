import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Collection from './components/Collection'
import Features from './components/Features'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-luxury-black text-gray-300 font-sans antialiased">
      <Navbar />
      <Hero />
      <About />
      <Collection />
      <Features />
      <Contact />
      <Footer />
    </div>
  )
}

export default App


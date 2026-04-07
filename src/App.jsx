import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Fleet from './components/Fleet'
import Coverage from './components/Coverage'
import Gallery from './components/Gallery'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-body">
      <Navbar />
      <Hero />
      <Services />
      <Fleet />
      <Coverage />
      <Gallery />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}

import React from 'react'
import { MapPin, Shield, Star, ChevronDown, Phone } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" className="hero-pattern min-h-screen flex flex-col justify-center relative pt-20 overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-saffron-200/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-56 h-56 rounded-full bg-sandalwood/20 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-saffron-50 border border-saffron-200 rounded-full px-4 py-1.5 mb-6 animate-on-load">
              <span className="font-kannada text-sm text-saffron-700 font-semibold">ಕರ್ನಾಟಕದಲ್ಲಿ ವಿಶ್ವಾಸಾರ್ಹ ಪ್ರಯಾಣ</span>
              <span className="w-2 h-2 rounded-full bg-karnataka-green animate-pulse" />
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-tight animate-on-load delay-100">
              Explore South India
              <span className="block text-saffron-500 mt-1">In Comfort & Style</span>
            </h1>

            <p className="mt-5 text-lg text-gray-600 leading-relaxed font-body animate-on-load delay-200 max-w-lg">
              From the vibrant streets of Bengaluru to the backwaters of Kerala —
              <strong className="text-sandalwood"> Yatra Travels</strong> connects you across
              Karnataka, Pune & Kerala with professional drivers and premium vehicles.
            </p>

            <p className="font-kannada text-saffron-600 text-base mt-2 animate-on-load delay-200">
              "ನಿಮ್ಮ ಪ್ರಯಾಣ, ನಮ್ಮ ಹೊಣೆ" — Your journey, our responsibility
            </p>

            <div className="flex flex-wrap gap-4 mt-8 animate-on-load delay-300">
              <a href="#contact" className="bg-saffron-500 hover:bg-saffron-600 text-white font-semibold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
                Book a Ride
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2 border-2 border-saffron-400 text-saffron-600 hover:bg-saffron-50 font-semibold px-8 py-3.5 rounded-full transition-all">
                <Phone size={16} /> Call Now
              </a>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 animate-on-load delay-400">
              {[
                { icon: Shield, text: 'Verified Drivers' },
                { icon: Star, text: '4.9★ Rated' },
                { icon: MapPin, text: 'Pune · Karnataka · Kerala' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-gray-600">
                  <Icon size={16} className="text-saffron-500" />
                  <span className="font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Real photo grid */}
          <div className="hidden lg:grid grid-cols-2 gap-4 animate-on-load delay-200">
            <div className="col-span-2 rounded-2xl overflow-hidden h-56 bg-orange-100 relative shadow-lg group">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop"
                alt="Karnataka landscape"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                <span className="text-white font-kannada text-sm font-semibold">ಕರ್ನಾಟಕ · Beautiful Karnataka</span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden h-44 bg-orange-100 relative shadow-md group">
              <img
                src="https://images.unsplash.com/photo-1590362891991-f776e747a588?w=400&auto=format&fit=crop"
                alt="Sedan car"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-3">
                <span className="text-white text-xs font-semibold">Comfortable Sedans</span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden h-44 bg-orange-100 relative shadow-md group">
              <img
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&auto=format&fit=crop"
                alt="Kerala backwaters"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-3">
                <span className="text-white text-xs font-semibold">Kerala Backwaters</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce text-saffron-400">
        <span className="text-xs font-medium">Scroll</span>
        <ChevronDown size={18} />
      </div>
    </section>
  )
}

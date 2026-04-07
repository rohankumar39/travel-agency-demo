import React from 'react'
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About Us', href: '#about' },
  { label: 'Book Now', href: '#contact' },
]

const destinations = [
  'Bengaluru', 'Mysuru', 'Mangaluru', 'Hubli',
  'Coorg', 'Hampi', 'Gokarna',
  'Kochi', 'Munnar', 'Thiruvananthapuram',
  'Pune', 'Sabarimala', 'Dharmasthala',
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Karnataka stripe */}
      <div className="karnataka-stripe h-1" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-saffron-500 to-saffron-700 flex items-center justify-center shadow-lg">
                <span className="text-white text-xl font-kannada font-bold">ಯ</span>
              </div>
              <div>
                <div className="font-display font-bold text-xl text-white">Yatra Travels</div>
                <div className="font-kannada text-xs text-saffron-400">ಯಾತ್ರಾ ಟ್ರಾವೆಲ್ಸ್</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Karnataka's trusted tour & travel agency. Serving Karnataka, Pune & Kerala with 
              verified drivers and premium vehicles since 2014.
            </p>
            <p className="font-kannada text-saffron-400 text-sm italic">
              "ನಿಮ್ಮ ಪ್ರಯಾಣ, ನಮ್ಮ ಹೊಣೆ"
            </p>
            <p className="text-xs text-gray-500 mt-1">Your journey, our responsibility</p>

            {/* Social links */}
            <div className="flex gap-3 mt-5">
              {[
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Youtube, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-gray-800 hover:bg-saffron-500 flex items-center justify-center transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-gray-400 hover:text-saffron-400 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-saffron-500/50" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-display font-bold text-white text-lg mb-4">Destinations</h4>
            <div className="flex flex-wrap gap-2">
              {destinations.map((d) => (
                <span key={d} className="text-xs bg-gray-800 text-gray-300 px-2.5 py-1 rounded-full hover:bg-saffron-500/20 hover:text-saffron-300 transition cursor-default">
                  {d}
                </span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white text-lg mb-4">Contact Us</h4>
            <div className="space-y-4">
              <a href="tel:+919876543210" className="flex items-start gap-3 hover:text-white transition group">
                <Phone size={16} className="text-saffron-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-gray-200">+91 98765 43210</div>
                  <div className="text-xs text-gray-500">Call or WhatsApp</div>
                </div>
              </a>
              <a href="mailto:info@yatratravels.in" className="flex items-start gap-3 hover:text-white transition">
                <Mail size={16} className="text-saffron-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-gray-200">info@yatratravels.in</div>
                  <div className="text-xs text-gray-500">Email us anytime</div>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-saffron-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-medium text-gray-200">Bengaluru, Karnataka</div>
                  <div className="text-xs text-gray-500">Serving: Karnataka · Kerala · Pune</div>
                </div>
              </div>
            </div>

            {/* GST / Reg */}
            <div className="mt-5 p-3 bg-gray-800 rounded-xl">
              <p className="text-xs text-gray-500">GST Registered Business</p>
              <p className="text-xs text-gray-400 font-mono mt-0.5">GSTIN: 29XXXXX0000X1ZX</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© 2025 Yatra Travels. All rights reserved.</p>
          <p className="font-kannada text-gray-600">ಎಲ್ಲಾ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ</p>
          <p>Made with ❤️ in Karnataka 🇮🇳</p>
        </div>
      </div>
    </footer>
  )
}

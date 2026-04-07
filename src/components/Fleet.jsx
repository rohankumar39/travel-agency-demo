import React from 'react'
import { Users, Briefcase, Star, CheckCircle } from 'lucide-react'

const fleet = [
  {
    name: 'Sedan (AC)',
    kannada: 'ಸೆಡಾನ್',
    models: 'Swift Dzire / Honda Amaze',
    seats: 4,
    luggage: 2,
    rating: 4.8,
    badge: 'Most Popular',
    badgeColor: 'bg-saffron-500',
    priceHint: '₹12–16 / km',
    img: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop',
    features: ['AC', 'Music System', 'GPS Tracked'],
  },
  {
    name: 'SUV (AC)',
    kannada: 'ಎಸ್‌ಯುವಿ',
    models: 'Ertiga / Innova Crysta',
    seats: 6,
    luggage: 4,
    rating: 4.9,
    badge: 'Best Comfort',
    badgeColor: 'bg-green-600',
    priceHint: '₹16–22 / km',
    img: 'https://images.unsplash.com/photo-1543465077-db45d34b88a5?w=600&auto=format&fit=crop',
    features: ['AC', 'Spacious Cabin', 'GPS Tracked'],
  },
  {
    name: 'Tempo Traveller',
    kannada: 'ಟೆಂಪೋ ಟ್ರಾವೆಲರ್',
    models: 'Force Traveller 12–17 Seater',
    seats: 14,
    luggage: 8,
    rating: 4.7,
    badge: 'Group Trips',
    badgeColor: 'bg-blue-600',
    priceHint: '₹25–35 / km',
    img: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&auto=format&fit=crop',
    features: ['AC', 'Large Luggage', 'GPS Tracked'],
  },
]

export default function Fleet() {
  return (
    <section id="fleet" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="font-kannada text-saffron-600 text-base font-semibold mb-2">ನಮ್ಮ ವಾಹನಗಳು</p>
          <h2 className="font-display font-black text-4xl text-gray-900 ornament-line inline-block pb-4">
            Our Fleet
          </h2>
          <p className="mt-8 text-gray-500 max-w-xl mx-auto">
            Clean, well-maintained, GPS-tracked vehicles — always ready for your next adventure.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {fleet.map((car) => (
            <div key={car.name} className="card-hover rounded-3xl overflow-hidden shadow-sm border border-orange-100 bg-white">
              <div className="relative h-52 overflow-hidden bg-orange-50">
                <img
                  src={car.img}
                  alt={car.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  onError={(e) => { e.target.style.display='none' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className={`absolute top-3 left-3 ${car.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                  {car.badge}
                </div>
                <div className="absolute bottom-3 left-3">
                  <p className="font-kannada text-white/80 text-xs">{car.kannada}</p>
                  <p className="text-white font-bold text-lg leading-tight">{car.name}</p>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-gray-400">{car.models}</p>
                <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                  <span className="flex items-center gap-1"><Users size={14} className="text-saffron-500" /> {car.seats} Seats</span>
                  <span className="flex items-center gap-1"><Briefcase size={14} className="text-saffron-500" /> {car.luggage} Bags</span>
                  <span className="flex items-center gap-1"><Star size={14} className="text-yellow-400 fill-yellow-400" /> {car.rating}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  {car.features.map(f => (
                    <span key={f} className="flex items-center gap-1 text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full border border-green-100">
                      <CheckCircle size={10} /> {f}
                    </span>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-orange-100 flex items-center justify-between">
                  <span className="text-saffron-600 font-bold text-lg">{car.priceHint}</span>
                  <a href="#contact" className="bg-saffron-500 hover:bg-saffron-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition">
                    Book This
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-400 text-sm mt-6">
          * Prices vary based on distance and season. Contact us for exact quotes.
        </p>
      </div>
    </section>
  )
}

import React from 'react'

const stats = [
  { value: '500+', label: 'Happy Customers', kannada: 'ತೃಪ್ತ ಗ್ರಾಹಕರು' },
  { value: '50+', label: 'Expert Drivers', kannada: 'ನಿಪುಣ ಚಾಲಕರು' },
  { value: '3', label: 'States Covered', kannada: 'ರಾಜ್ಯಗಳು' },
  { value: '24/7', label: 'Always Available', kannada: 'ಸದಾ ಲಭ್ಯ' },
]

const routes = [
  { from: 'Bengaluru', to: 'Mysuru', km: '150 km', time: '3 hrs' },
  { from: 'Bengaluru', to: 'Mangaluru', km: '350 km', time: '6 hrs' },
  { from: 'Bengaluru', to: 'Goa', km: '560 km', time: '9 hrs' },
  { from: 'Bengaluru', to: 'Kochi', km: '600 km', time: '10 hrs' },
  { from: 'Bengaluru', to: 'Pune', km: '840 km', time: '14 hrs' },
  { from: 'Hubli', to: 'Mangaluru', km: '280 km', time: '5 hrs' },
]

export default function Coverage() {
  return (
    <section className="py-20 bg-cream relative overflow-hidden">
      {/* Decorative mandala bg */}
      <div className="absolute right-0 top-0 opacity-5 pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 200 200" fill="none">
          {[...Array(8)].map((_, i) => (
            <ellipse key={i} cx="100" cy="100" rx="80" ry="20" stroke="#f97316" strokeWidth="1.5"
              transform={`rotate(${i * 22.5} 100 100)`} />
          ))}
          <circle cx="100" cy="100" r="60" stroke="#f97316" strokeWidth="1" />
          <circle cx="100" cy="100" r="40" stroke="#C4956A" strokeWidth="1" />
          <circle cx="100" cy="100" r="20" stroke="#f97316" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((s) => (
            <div key={s.label} className="text-center bg-white rounded-2xl p-6 shadow-sm border border-orange-100 card-hover">
              <div className="font-display font-black text-4xl text-saffron-500">{s.value}</div>
              <div className="font-kannada text-xs text-gray-400 mt-1">{s.kannada}</div>
              <div className="font-semibold text-gray-700 text-sm mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Routes */}
        <div className="text-center mb-10">
          <p className="font-kannada text-saffron-600 text-base font-semibold mb-2">ನಮ್ಮ ಮಾರ್ಗಗಳು</p>
          <h2 className="font-display font-black text-3xl text-gray-900">Popular Routes</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {routes.map((r) => (
            <div key={r.from + r.to} className="flex items-center justify-between bg-white rounded-xl px-5 py-4 border border-orange-100 card-hover">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-saffron-500" />
                <span className="font-semibold text-gray-800">{r.from}</span>
                <svg width="24" height="8" viewBox="0 0 24 8">
                  <path d="M0 4h20M17 1l4 3-4 3" stroke="#f97316" strokeWidth="1.5" fill="none" />
                </svg>
                <span className="font-semibold text-gray-800">{r.to}</span>
              </div>
              <div className="text-right">
                <div className="text-saffron-600 font-bold text-sm">{r.km}</div>
                <div className="text-gray-400 text-xs">{r.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

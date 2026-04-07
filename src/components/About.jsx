import React from 'react'
import { CheckCircle } from 'lucide-react'

const highlights = [
  'GPS-tracked vehicles for your safety',
  'All drivers police-verified & licensed',
  'Clean AC vehicles, always sanitized',
  'No hidden charges — transparent billing',
  'Emergency support available 24/7',
  'Kannada & English speaking drivers',
]

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="karnataka-stripe h-1 mb-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left: real photo grid */}
          <div className="relative grid grid-cols-2 gap-3">
            <div className="col-span-2 rounded-2xl overflow-hidden h-56 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=700&auto=format&fit=crop"
                alt="Happy travellers"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden h-36 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&auto=format&fit=crop"
                alt="Our driver"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden h-36 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1543465077-db45d34b88a5?w=400&auto=format&fit=crop"
                alt="Our SUV"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-saffron-500 text-white rounded-2xl px-5 py-4 shadow-xl">
              <div className="font-display font-black text-3xl">10+</div>
              <div className="text-xs font-semibold opacity-90">Years of Trust</div>
              <div className="font-kannada text-xs opacity-80">ಅನುಭವ</div>
            </div>
          </div>

          {/* Right content */}
          <div>
            <p className="font-kannada text-saffron-600 text-base font-semibold mb-2">ನಮ್ಮ ಬಗ್ಗೆ</p>
            <h2 className="font-display font-black text-4xl text-gray-900 leading-tight mb-4">
              Karnataka's <span className="text-saffron-500">Trusted</span> Travel Partner
            </h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              Founded in Bengaluru, <strong>Yatra Travels</strong> has been connecting South India's most
              cherished destinations for over a decade. We take pride in our roots —
              born from Karnataka's hospitality culture, we extend it to every ride.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Whether it's a family pilgrimage to Dharmasthala, a corporate trip to Pune,
              or a leisurely drive through Kerala's backwaters — our drivers know the roads,
              the culture, and the language.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((h) => (
                <div key={h} className="flex items-start gap-2.5">
                  <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />
                  <span className="text-gray-700 text-sm">{h}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-saffron-50 rounded-xl border border-saffron-100">
              <p className="font-kannada text-saffron-700 text-sm font-semibold">
                "ಅತಿಥಿ ದೇವೋ ಭವ" — The guest is like God.
              </p>
              <p className="text-gray-500 text-xs mt-1">This ancient saying guides everything we do.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

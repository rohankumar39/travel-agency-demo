import React from 'react'

const services = [
  {
    title: 'Local City Rides',
    kannada: 'ನಗರ ಪ್ರಯಾಣ',
    desc: 'AC rides within Bengaluru, Mysuru, Mangaluru & all major Karnataka cities.',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&auto=format&fit=crop',
    color: 'from-orange-400 to-saffron-500',
  },
  {
    title: 'Outstation Trips',
    kannada: 'ಹೊರ ನಗರ ಪ್ರಯಾಣ',
    desc: 'Pune ↔ Karnataka ↔ Kerala. One-way or round trips with experienced drivers.',
    img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&auto=format&fit=crop',
    color: 'from-red-400 to-orange-500',
  },
  {
    title: 'Pilgrimage Tours',
    kannada: 'ತೀರ್ಥಯಾತ್ರೆ',
    desc: 'Dharmasthala, Kukke Subramanya, Sabarimala, Shirdi and major religious sites.',
    img: 'https://images.unsplash.com/photo-1621504450181-5d356f61d307?w=500&auto=format&fit=crop',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    title: 'Group & Corporate',
    kannada: 'ಗ್ರೂಪ್ ಪ್ರಯಾಣ',
    desc: 'Tempo travellers for families, weddings, corporate events and school trips.',
    img: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=500&auto=format&fit=crop',
    color: 'from-green-500 to-emerald-600',
  },
  {
    title: 'Airport Transfers',
    kannada: 'ವಿಮಾನ ನಿಲ್ದಾಣ',
    desc: 'On-time pickup & drop to Bengaluru, Mangaluru, Kochi and Pune airports. 24/7.',
    img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&auto=format&fit=crop',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    title: 'Hourly Rental',
    kannada: 'ಗಂಟೆ ಬಾಡಿಗೆ',
    desc: 'Hire a driver by the hour for errands, meetings or city sightseeing at your pace.',
    img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=500&auto=format&fit=crop',
    color: 'from-purple-400 to-violet-500',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="karnataka-stripe h-1 absolute top-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="font-kannada text-saffron-600 text-base font-semibold mb-2">ನಮ್ಮ ಸೇವೆಗಳು</p>
          <h2 className="font-display font-black text-4xl text-gray-900 ornament-line inline-block pb-4">
            Our Services
          </h2>
          <p className="mt-8 text-gray-500 max-w-xl mx-auto">
            Tailored travel solutions covering South India's most beautiful routes — professionally and affordably.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="card-hover rounded-2xl overflow-hidden border border-orange-100 group cursor-default bg-white shadow-sm">
              {/* Image */}
              <div className="h-40 overflow-hidden relative">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.parentElement.className += ' bg-orange-100'
                    e.target.style.display = 'none'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className={`absolute top-3 left-3 w-8 h-8 rounded-lg bg-gradient-to-br ${s.color} flex items-center justify-center shadow-md`}>
                  <span className="text-white text-xs font-bold">{s.title[0]}</span>
                </div>
              </div>
              {/* Content */}
              <div className="p-5">
                <p className="font-kannada text-xs text-saffron-500 font-semibold mb-1">{s.kannada}</p>
                <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

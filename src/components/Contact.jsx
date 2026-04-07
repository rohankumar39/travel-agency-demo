import React, { useState } from 'react'
import { Phone, Mail, MapPin, MessageCircle, Send, Clock } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', from: '', to: '', date: '', vehicle: '', msg: '' })
  const [sent, setSent] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // Build WhatsApp message
    const text = encodeURIComponent(
      `🚗 *Yatra Travels Booking Request*\n\n` +
      `👤 Name: ${form.name}\n` +
      `📞 Phone: ${form.phone}\n` +
      `📍 From: ${form.from}\n` +
      `📍 To: ${form.to}\n` +
      `📅 Date: ${form.date}\n` +
      `🚙 Vehicle: ${form.vehicle}\n` +
      `💬 Message: ${form.msg || 'N/A'}`
    )
    window.open(`https://wa.me/919876543210?text=${text}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="karnataka-stripe h-1 absolute top-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="font-kannada text-saffron-600 text-base font-semibold mb-2">ಸಂಪರ್ಕಿಸಿ</p>
          <h2 className="font-display font-black text-4xl text-gray-900 ornament-line inline-block pb-4">
            Book Your Ride
          </h2>
          <p className="mt-8 text-gray-500 max-w-xl mx-auto">
            Fill in your trip details and we'll confirm your booking via WhatsApp instantly.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-cream rounded-2xl p-6 border border-orange-100">
              <h3 className="font-display font-bold text-xl text-gray-800 mb-5">Get in Touch</h3>

              {[
                {
                  icon: Phone,
                  title: 'Call / WhatsApp',
                  sub: 'ಕರೆ ಮಾಡಿ',
                  val: '+91 98765 43210',
                  href: 'tel:+919876543210',
                  color: 'bg-green-500',
                },
                {
                  icon: Mail,
                  title: 'Email Us',
                  sub: 'ಇಮೇಲ್',
                  val: 'info@yatratravels.in',
                  href: 'mailto:info@yatratravels.in',
                  color: 'bg-blue-500',
                },
                {
                  icon: MapPin,
                  title: 'Based In',
                  sub: 'ಕಚೇರಿ',
                  val: 'Bengaluru, Karnataka',
                  href: '#',
                  color: 'bg-saffron-500',
                },
                {
                  icon: Clock,
                  title: 'Availability',
                  sub: 'ಸಮಯ',
                  val: '24/7 — All days',
                  href: '#',
                  color: 'bg-purple-500',
                },
              ].map(({ icon: Icon, title, sub, val, href, color }) => (
                <a key={title} href={href} className="flex items-center gap-4 p-3 rounded-xl hover:bg-orange-50 transition group">
                  <div className={`${color} w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm`}>
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-kannada text-gray-400">{sub}</p>
                    <p className="font-semibold text-gray-800 text-sm leading-tight">{title}</p>
                    <p className="text-saffron-600 text-sm font-medium">{val}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* WhatsApp quick button */}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all w-full"
            >
              <MessageCircle size={20} />
              <span>Chat on WhatsApp</span>
              <span className="font-kannada text-sm font-normal opacity-80">ವಾಟ್ಸ್ಆಪ್</span>
            </a>
          </div>

          {/* Booking form */}
          <form onSubmit={submit} className="lg:col-span-3 bg-cream rounded-2xl p-6 border border-orange-100 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-xl text-gray-800 mb-2">Trip Details</h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Your Name *</label>
                <input
                  name="name" required value={form.name} onChange={handle}
                  placeholder="Ramesh Kumar"
                  className="w-full border border-orange-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Phone Number *</label>
                <input
                  name="phone" required value={form.phone} onChange={handle}
                  placeholder="+91 99999 00000"
                  className="w-full border border-orange-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">From *</label>
                <input
                  name="from" required value={form.from} onChange={handle}
                  placeholder="Bengaluru"
                  className="w-full border border-orange-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">To *</label>
                <input
                  name="to" required value={form.to} onChange={handle}
                  placeholder="Mysuru / Kerala / Pune"
                  className="w-full border border-orange-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Travel Date *</label>
                <input
                  type="date" name="date" required value={form.date} onChange={handle}
                  className="w-full border border-orange-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Vehicle Type</label>
                <select
                  name="vehicle" value={form.vehicle} onChange={handle}
                  className="w-full border border-orange-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron-400"
                >
                  <option value="">Select vehicle</option>
                  <option>Sedan (AC) — Dzire / Amaze</option>
                  <option>SUV (AC) — Ertiga / Innova</option>
                  <option>Tempo Traveller (12–17 Seater)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">Additional Notes</label>
              <textarea
                name="msg" value={form.msg} onChange={handle} rows={3}
                placeholder="Any special requirements, number of passengers, stops, etc."
                className="w-full border border-orange-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron-400 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-saffron-500 hover:bg-saffron-600 text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <Send size={16} />
              Send via WhatsApp
              {sent && <span className="ml-2 text-sm font-normal">✓ Sent!</span>}
            </button>
            <p className="text-center text-xs text-gray-400">
              Your booking request will be sent directly to our WhatsApp for instant confirmation.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

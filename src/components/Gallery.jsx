import React, { useState } from 'react'
import { Plus, X, ImageIcon } from 'lucide-react'

const defaultGallery = [
  { id: 1, src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&auto=format&fit=crop', caption: 'Coorg, Karnataka', kannada: 'ಕೊಡಗು' },
  { id: 2, src: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&auto=format&fit=crop', caption: 'Our Sedan Fleet', kannada: 'ಸೆಡಾನ್ ವಾಹನ' },
  { id: 3, src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop', caption: 'Kerala Backwaters', kannada: 'ಕೇರಳ ಹಿನ್ನೀರು' },
  { id: 4, src: 'https://images.unsplash.com/photo-1543465077-db45d34b88a5?w=600&auto=format&fit=crop', caption: 'SUV for Groups', kannada: 'ಗ್ರೂಪ್ SUV' },
  { id: 5, src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&auto=format&fit=crop', caption: 'Scenic Ghat Roads', kannada: 'ಘಟ್ಟದ ರಸ್ತೆ' },
  { id: 6, src: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&auto=format&fit=crop', caption: 'Tempo Traveller', kannada: 'ಟೆಂಪೋ ಟ್ರಾವೆಲರ್' },
  { id: 7, src: 'https://images.unsplash.com/photo-1621504450181-5d356f61d307?w=600&auto=format&fit=crop', caption: 'Temple Visits', kannada: 'ದೇವಸ್ಥಾನ' },
  { id: 8, src: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&auto=format&fit=crop', caption: 'Airport Transfers', kannada: 'ವಿಮಾನ ನಿಲ್ದಾಣ' },
  { id: 9, src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&auto=format&fit=crop', caption: 'Happy Travellers', kannada: 'ತೃಪ್ತ ಗ್ರಾಹಕರು' },
]

export default function Gallery() {
  const [images, setImages] = useState(defaultGallery)
  const [lightbox, setLightbox] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [newImg, setNewImg] = useState({ src: '', caption: '', kannada: '' })

  const addImage = () => {
    if (!newImg.src) return
    setImages([...images, { ...newImg, id: Date.now() }])
    setNewImg({ src: '', caption: '', kannada: '' })
    setShowForm(false)
  }

  const removeImage = (id) => setImages(images.filter(img => img.id !== id))

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="karnataka-stripe h-1 mb-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="font-kannada text-saffron-600 text-base font-semibold mb-2">ಚಿತ್ರಸಂಗ್ರಹ</p>
          <h2 className="font-display font-black text-4xl text-gray-900 ornament-line inline-block pb-4">
            Gallery
          </h2>
          <p className="mt-8 text-gray-500 max-w-xl mx-auto">
            Glimpses of beautiful destinations, our fleet, and happy travellers.
          </p>
        </div>

        <div className="flex justify-end mb-6">
          <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 bg-saffron-500 hover:bg-saffron-600 text-white px-5 py-2.5 rounded-full font-semibold text-sm transition shadow-md">
            <Plus size={16} /> Add Your Photo
          </button>
        </div>

        {showForm && (
          <div className="bg-cream border border-orange-200 rounded-2xl p-6 mb-8 shadow-sm">
            <h4 className="font-display font-bold text-lg mb-4 text-gray-800">Add a New Photo</h4>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="sm:col-span-3">
                <label className="block text-sm font-medium text-gray-600 mb-1">Image URL</label>
                <input type="url" placeholder="https://example.com/photo.jpg" value={newImg.src}
                  onChange={(e) => setNewImg({ ...newImg, src: e.target.value })}
                  className="w-full border border-orange-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400 bg-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Caption (English)</label>
                <input type="text" placeholder="Mysuru Palace" value={newImg.caption}
                  onChange={(e) => setNewImg({ ...newImg, caption: e.target.value })}
                  className="w-full border border-orange-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400 bg-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Kannada (Optional)</label>
                <input type="text" placeholder="ಮೈಸೂರು ಅರಮನೆ" value={newImg.kannada}
                  onChange={(e) => setNewImg({ ...newImg, kannada: e.target.value })}
                  className="w-full border border-orange-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-saffron-400 bg-white font-kannada" />
              </div>
              <div className="flex items-end gap-2">
                <button onClick={addImage} className="flex-1 bg-saffron-500 hover:bg-saffron-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition">Add</button>
                <button onClick={() => setShowForm(false)} className="border border-gray-300 text-gray-500 hover:bg-gray-50 px-4 py-2.5 rounded-xl text-sm transition">Cancel</button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {images.map((img) => (
            <div key={img.id} className="relative group rounded-2xl overflow-hidden shadow-sm card-hover cursor-pointer aspect-[4/3]">
              {img.src ? (
                <img src={img.src} alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onClick={() => setLightbox(img)}
                  onError={(e) => { e.target.style.display='none' }} />
              ) : (
                <div className="w-full h-full bg-orange-50 flex flex-col items-center justify-center gap-2 text-saffron-300">
                  <ImageIcon size={36} /><span className="text-xs">Add your photo</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setLightbox(img)}>
                <div className="absolute bottom-3 left-3">
                  {img.kannada && <p className="font-kannada text-white text-xs font-semibold">{img.kannada}</p>}
                  <p className="text-white text-sm font-medium">{img.caption}</p>
                </div>
              </div>
              <button onClick={(e) => { e.stopPropagation(); removeImage(img.id) }}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition hover:bg-red-600">
                <X size={12} />
              </button>
            </div>
          ))}
        </div>

        {lightbox && (
          <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setLightbox(null)}>
            <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setLightbox(null)} className="absolute -top-10 right-0 text-white hover:text-saffron-400 transition"><X size={28} /></button>
              <img src={lightbox.src} alt={lightbox.caption} className="w-full rounded-2xl shadow-2xl max-h-[75vh] object-contain" />
              <div className="text-center mt-3">
                {lightbox.kannada && <p className="font-kannada text-saffron-400 text-sm">{lightbox.kannada}</p>}
                <p className="text-white font-medium">{lightbox.caption}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

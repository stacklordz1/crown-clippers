import { useState } from 'react'
import { Link } from 'react-router-dom'

import Gallery1 from '../assets/images/image-1.jpg'
import Gallery2 from '../assets/images/image-2.jpg'
import Gallery3 from '../assets/images/image-3.jpg'
import Gallery4 from '../assets/images/image-4.jpg'
import Gallery5 from '../assets/images/image-5.jpg'
import Gallery6 from '../assets/images/image-6.jpg'
import Gallery7 from '../assets/images/image-7.jpg'
import Gallery8 from '../assets/images/image-8.jpg'
import Gallery9 from '../assets/images/image-9.jpg'
import Gallery10 from '../assets/images/image-10.jpg'
import Gallery11 from '../assets/images/image-11.jpg'
import Gallery12 from '../assets/images/image-12.jpg'

const galleryImages = [
  Gallery1,
  Gallery2,
  Gallery3,
  Gallery4,
  Gallery5,
  Gallery6,
  Gallery7,
  Gallery8,
  Gallery9,
  Gallery10,
  Gallery11,
  Gallery12
]

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <div className="bg-gradient-to-l from-neutral-800 bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="py-24 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
          Our Work
        </h1>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Take a look at some of our latest cuts, styles, and transformations.
          Precision and style in every detail.
        </p>
      </section>

      {/* GALLERY GRID */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              onClick={() => setSelectedImage(image)}
              className="relative group overflow-hidden rounded-xl cursor-pointer"
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                loading="lazy"
                className="w-full aspect-square object-cover transform group-hover:scale-110 transition duration-500"
              />

              {/* overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
              >
                <span className="text-white font-semibold">
                  Crown and Clippers
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FULLSCREEN MODAL */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center px-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Full view"
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-8">
          Like What You See?
        </h2>

        <Link
          to="/book"
          className="animate-bounce inline-block bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-400 transition"
        >
          Book an Appointment
        </Link>
      </section>

    </div>
  )
}

export default Gallery

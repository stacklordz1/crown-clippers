import React from 'react'
import BackgroundImage from '../assets/images/background.jpg'
import { Link } from 'react-router-dom'

import Barber1 from '../assets/images/barber-1.jpg'
import Barber2 from '../assets/images/barber-2.jpg'
import Barber3 from '../assets/images/barber-3.jpg'
import Barber4 from '../assets/images/barber-4.jpg'
import Barber5 from '../assets/images/barber-5.jpg'
import Barber6 from '../assets/images/barber-6.jpg'
import Barber7 from '../assets/images/barber-7.jpg'
import Barber8 from '../assets/images/barber-8.jpg'



const barbers = [
  {
    image: Barber1,
    name: "John V.",
    speciality: "Precision Fades",
  },
  {
    image: Barber2,
    name: "Francis M.",
    speciality: "Beard Trimming & Shaping",
  },
  {
    image: Barber3,
    name: "Joe D..",
    speciality: "Classic Gentleman Cuts",
  },
  {
    image: Barber4,
    name: "Michael L.",
    speciality: "Modern Hair Styling",
  },
  {
    image: Barber5,
    name: "Leo B.",
    speciality: "Hot Towel Shaves",
  },
  {
    image: Barber6,
    name: "James O.",
    speciality: "Kids Haircuts",
  },
  {
    image: Barber7,
    name: "Mike R.",
    speciality: "Hairline & Edge Ups",
  },
  {
    image: Barber8,
    name: "Rory T.",
    speciality: "Custom Hair Designs"
  }
]








const About = () => {
  return (
    <div className='bg-black text-white'>
      {/* Hrero section */}
      <section className='relative h-[70vh] flex items-center justify-center'>
        <img src={BackgroundImage} alt="Crown clippers shop"
        className='absolute inset-0 w-full h-full opacity-40' />

        <div className='relative z-10 text-center max-w-3xl px-6'>
          <h1 className='text-4xl md:text-5xl font-bold mb-4'>
            Welcome to Crown & Clippers
          </h1>
          <p className='text-lg text-gray-200 italic'>
            Where style meets precision. We deliver clean, modern cuts with a
            personal touch that keeps clients coming back.
          </p>
        </div>
      </section>

      {/* Story section */}
      <section className='max-w-6xl mx-auto px-6 py-16'>
        <h2 className='text-3xl  font-semibold text-center mb-6'>Our story</h2>
        <p className='text-gray-300 italic text-xl leading-relaxed md:mb-3'>
          Founded in 2025, Crown Clippers was created out of a passion for
          precision barbering. We focus on modern techniques and personal
          attention, making sure every client leaves satisfied.
        </p>
        <p className='text-gray-300 italic leading-relaxed text-xl'>
          Our unique style combines classic barbering with contemporary trends,
          creating a vibe that’s welcoming, professional, and stylish.
        </p>
      </section>

      {/* Team section */}
      <section className='bg-neutral-900 py-16'>
        <div className='max-w-6xl mx-auto px-6 '>
          <h2 className='text-white font-semibold text-3xl mb-10 text-center'>Meet the Team</h2>
        

        <div className='grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-4'> 
          {barbers.map((item, index) => (
            <div key={index}>
              <img src={item.image}
                alt={item.name} 
                loading='lazy'
                className='w-full object-cover rounded-full border border-gray-900 hover:border-gray-600 hover:scale-105 
                hover:shadow-md transition-all duration-300 '/>

              <div className='p-4'>
                <p className='text-sm text-gray-400 mt-2 text-center'>
                  {item.speciality}
                </p>
                <p className='font-semibold text-lg'> 
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* CTA section */}
      <section className='py-20 text-center'>
        <h3 className='text-3xl font-bold mb-8'>Ready for a Fresh Cut?</h3>
        <Link to="/book" className='animate-bounce inline-block bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-400  transition'>
          Book Now
        </Link>
      </section>

    </div>
  )
}

export default About

import React from 'react'
import BackgroundImage from '../assets/images/background.jpg'
import AboutTeaserImage from '../assets/images/about-teaser.jpg'
import Gallery1 from '../assets/images/image-1.jpg';
import Gallery2 from '../assets/images/image-2.jpg';
import Gallery3 from '../assets/images/image-3.jpg';
import Gallery4 from '../assets/images/image-4.jpg';
import Gallery5 from '../assets/images/image-5.jpg';
import Gallery6 from '../assets/images/image-6.jpg';
import Gallery7 from '../assets/images/image-7.jpg';
import Gallery8 from '../assets/images/image-8.jpg';
import Client1 from '../assets/images/client-1.jpg'
import Client2 from '../assets/images/client-2.jpg'
import Client3 from '../assets/images/client-3.jpg'
import Client4 from '../assets/images/client-4.jpg'
import { Link } from 'react-router-dom';
import { FaBars, FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

const galleryImages = [Gallery1, Gallery2, Gallery3, Gallery4, Gallery5, Gallery6, Gallery7, Gallery8];

const services = [
  { title: "Classic Haircut", price: "$15", desc: "Clean, tailored cut" },
  { title: "Fade / Taper", price: "$18", desc: "Sharp modern fade" },
  { title: "Beard Trim", price: "$10", desc: "Shape & line-up" },
  { title: "Haircut + Beard", price: "$22", desc: "Complete grooming" },
  { title: "Kids Haircut", price: "$12", desc: "Ages 5–12" },
  { title: "Hot Towel Shave", price: "$20", desc: "Traditional finish" },
  { title: "Line Up", price: "$8", desc: "Clean edges" },
  { title: "Premium Package", price: "$30", desc: "Full experience" }
];

const testimonials = [
  {
    quote: "Best cut I’ve had in years.",
    text: "The attention to detail is crazy. Clean fades, sharp line-ups, and a chill environment. I don’t go anywhere else anymore.",
    name: "Michael T.",
    image: Client1
  },
  {
    quote: "Consistent every single time.",
    text: "No rush, no mistakes. You sit down knowing you’ll leave fresh. That’s rare these days.",
    name: "Eva K.",
    image: Client2
  },
  {
    quote: "More than just a haircut.",
    text: "From the vibe to the precision, everything feels professional. You walk out feeling confident.",
    name: "Jordan A.",
    image: Client3
  },
  {
    quote: "Worth every dollar.",
    text: "I’ve tried many barbers, but Crown & Clippers just hits different. Quality, cleanliness, and skill.",
    name: "Samuel R.",
    image: Client4
  }
];




const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <div className='relative  min-h-screen '>
        {/* Background Image */}
        <img src={BackgroundImage} alt="hero-img" className='absolute w-full h-full object-cover inset-0' />
        {/* Overlay */}
        <div className='absolute w-full h-full bg-black/60 inset-0'></div>
        {/* Content */}
        <div className='relative flex justify-center items-center text-center min-h-screen px-6'>
          <div className='text-white max-w-xl'>
            <h1 className='text-4xl font-bold mb-4'>Welcome to Crown & Clippers</h1>
            <h3 className='text-2xl'>where style meets precision</h3>
            <p className='mt-4 mb-20 text-xl'>Timeless cuts, clean fades, and professional grooming for every man.</p>
            <Link to='/book' className='inline-block animate-bounce mt-6 border border-gray-600 bg-black text-white px-6 py-4 rounded-full font-semibold hover:bg-gray-200 hover:text-black transition duration-300'>Book an Appointment</Link>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section className='bg-neutral-950 text-white py-20 px-8'>
        <div className='text-center mx-auto max-w-7xl' >
          <h2 className='font-bold text-4xl tracking-tight'>Our Services</h2>
          <p className='mt-3 text-neutral-400'>Premium grooming for every style</p>

          <div className='mt-14 gap-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'>
            {services.map((service, index) => (
              <div key={index} className=' bg-neutral-900 rounded-2xl p-10 border border-neutral-800
            transition-all duration-300 hover:border-neutral-600 hover:-translate-y-2 hover:shadow-lg hover:shadow-gray-950'>
                <h3 className='font-semibold text-xl mb-2'>{service.title}</h3>
                <p className='text-neutral-300 text-sm'>{service.desc}</p>
                <p className='mt-6 text-white font-bold text-2xl'>{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About teaser section */}

      <section className='bg-neutral-950 text-white py-20 px-6'>
        <div className='flex flex-col md:flex-row justify-center items-center gap-10 max-w-6xl mx-auto'>
          {/* About teaser image  */}
          <div className='flex-1'>
            <img src={AboutTeaserImage} className='rounded-3xl w-full object-cover shadow-lg' alt="about-teaser-image" />
          </div>

          {/* About teaser text */}
          <div className='flex-1 text-center md:text-left'>
            <h2 className=' mb-4 text-3xl font-bold'>Who We Are</h2>
            <p className='mb-6 text-lg'>Experience precision cuts, sharp fades, and styles that speak for themselves.
              At Crown & Clippers ,
              it’s not just a haircut—it’s a statement. <br />  Book your spot today and redefine your look.</p>

            <Link className='animate-bounce inline-block font-semibold border border-gray-600  text-lg rounded-full py-2 px-6 hover:text-black hover:bg-white transition duration-300'
              to="/about">Learn more</Link>
          </div>
        </div>
      </section>

      {/* Gallery teaser section */}
      <section className='bg-neutral-950 text-white py-20 px-6'>
        <div className='max-w-7xl mx-auto'>
          <h2 className='text-center text-3xl font-bold mb-10'>Gallery</h2>
          <div className='overflow-hidden relative  '>
            <div className='flex w-max animate-scroll' >
              {[...galleryImages, ...galleryImages].map((src, index) => (
                <div key={index} className='flex-none w-64 h-84 mr-4 rounded-lg overflow-hidden'>
                  <img src={src} alt={`gallery ${index + 1}`} className='h-full w-full object-cover' />
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Gallery CTA */}
        <div className='mt-12 text-center' >
          <Link to='/gallery' className='animate-bounce inline-block font-semibold border border-gray-600 text-lg px-6 py-2 rounded-full hover:bg-white hover:text-black transition duration-300'>
            View Full Gallery
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className='bg-neutral-950 text-white py-20 px-6'>
        <div className='max-w-7xl mx-auto'>
          <h2 className='text-center text-3xl font-bold mb-10'>What Our Clients Say</h2>

          <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
            {testimonials.map((item, index) => (
              <div key={index} className='border border-gray-800 p-8 rounded-2xl
              transition-all duration-300 hover:translate-y-2 hover:border-gray-600'>
                {/* quote */}
                <h3 className='text-lg font-semibold mb-3'>{item.quote}</h3>
                {/* review */}
                <p className='text-sm leading-relaxed text-gray-400 mb-8'>{item.text}</p>
                {/* client */}
                <div className=' flex gap-4  items-center '>
                  <p>{item.name}</p>
                  <img src={item.image} alt={item.name} className='rounded-full w-10  object-cover border border-neutral-700' />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Booking CTA */}
      <section className='bg-neutral-950 text-white py-20 px-6'>
        <div className='max-w-4xl mx-auto text-center'>
          <h2 className='font-bold text-3xl mb-6'>Ready for a Fresh Cut? </h2>
          <p className='text-neutral-400 mb-8'> Book your appointment and experience precision cuts, clean fades, and professional grooming.</p>
          <Link to='./book' className='animate-bounce inline-block font-semibold border border-gray-600 text-lg px-6 py-2
         rounded-full hover:bg-white hover:text-black transition duration-300'>Book Now</Link>

        </div>
      </section>
      {/* Footer */}
      <footer className='bg-neutral-950 text-white py-16 px-6' >
        <div className='max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {/* contact info */}
          <div>
            <h3 className='text-white text-lg font-bold mb-4'>Crown & Clippers</h3>
            <p>123 Barber Street</p>
            <p>City, State, ZIP</p>
            <p>Open: Mon-Sat, 9am-7pm</p>
          </div>
          {/* contact methods */}
          <div>
            <h3 className='text-white text-lg font-bold mb-4'>Get in Touch</h3>
            <p>Phone: <a href="tel:+1234567890" className='hover:underline'> +353 678 983 383</a></p>
            <p>Email: <a href="mailto:info@crownclippers.com" className='hover:underline'>info@crownclippers.com</a></p>
          </div>

          {/* social media */}
          <div>
            <h3 className='text-white text-lg font-bold mb-4'>Follow us</h3>
            <div className='flex gap-4'>
              <a href="#" className='hover:scale-120 transition-all duration-300'><FaInstagram size={30} /></a>
              <a href="#" className='hover:scale-120 transition-all duration-300'><FaFacebookF size={30} /></a>
              <a href="#" className=''><FaWhatsapp size={30} /></a>
            </div>
          </div>

          {/* Optional Notes */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">More Info</h3>
            <p className="text-sm">© 2025 Crown & Clippers. All rights reserved.</p>
            <p className="text-sm mt-2">Professional grooming for every style.</p>
          </div>
        </div>
      </footer>


    </>

  )
}

export default Home

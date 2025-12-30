import { useState } from 'react'

const Book = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(formData)
    alert('Booking submitted successfully')
  }

  return (
    <div className='min-h-screen mt-10 bg-black text-white flex items-center justify-center px-6'>
      <div className='w-full  max-w-xl bg-neutral-900 rounded-2xl shadow-lg p-8'>
        {/* Header */}
        <div className='text-center mb-8'>
          <h1 className='text-3xl font-serif font-bold mb-2'>Book an Appointment</h1>
          <p className='text-gray-400'>Classic cuts. Clean fades. Professional service.</p>
        </div>
        {/* form */}
        <form className='space-y-6' onSubmit={handleSubmit}>
          <div>
            <label className='block mb-1 text-sm text-gray-300'>Full Name</label>
            <input type="text" name='name' required value={formData.name} onChange={handleChange}
              className='w-full rounded-lg bg-black border border-neutral-700 px-4 py-3 focus:outline-none focus:border-white' />
          </div>
          {/* Phone */}
          <div>
            <label className='block mb-1 text-sm text-gray-300'>Phone Number</label>
            <input type="tel" name='phone'
              required value={formData.phone} onChange={handleChange}
              className='w-full rounded-lg bg-black border border-neutral-700 px-4 py-3 focus:outline-none focus:border-white' />
          </div>
          {/* Service */}
          <div>
            <label className='block mb-1 text-sm text-gray-300'>Service</label>
            <select name="service"
              required value={formData.service} onChange={handleChange}
              className='w-full rounded-lg bg-black border border-neutral-700 px-4 py-3 focus:outline-none focus:border-white' >
              <option value="">Select a service</option>
              <option value="Classic Haircut">Classic Haircut</option>
              <option value="Fade">Fade</option>
              <option value="Beard Trim">Bread Trim</option>
              <option value="Haircut & Beard">Haircut and Beard</option>
            </select>
          </div>
          {/* Date & Time */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
            <div>
              <label className='block mb-1 text-sm text-gray-300'>Date</label>
              <input type="date" name='date' required value={formData.date} onChange={handleChange}
                className='w-full rounded-lg bg-black border border-neutral-700 px-4 py-3 focus:outline-none focus:border-white' />
            </div>
            <div>
              <label className='block mb-1 text-sm text-gray-300'>Time</label>
              <input required value={formData.time} onChange={handleChange} type="time" name="time"
                className='w-full rounded-lg bg-black border border-neutral-700 px-4 py-3 focus:outline-none focus:border-white' />
            </div>
          </div>
          {/* Submit */}
          <button type="submit"
            className='w-full bg-white text-black rounded-full font-semibold py-3 hover:bg-gray-400 transition'  >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>

  )
}

export default Book

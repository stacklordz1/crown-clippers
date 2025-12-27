import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Book from './pages/Book'
import Gallery from './pages/Gallery'
import About from './pages/About'
import Contact from './pages/Contact'


const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/gallery' element={<Gallery />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/book' element={<Book />} />
      </Routes>
    </div>

  )
}

export default App

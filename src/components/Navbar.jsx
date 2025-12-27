import { useState } from 'react'
import { GiHamburgerMenu } from 'react-icons/gi'
import { RiCloseLargeFill } from 'react-icons/ri'
import { NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
  {to: '/book', label: 'Book'}
]

const linkClassName =
  'hover:bg-white rounded-2xl px-4 py-2 transition-all duration-300 hover:text-black '

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0    left-0 w-full z-50 bg-black text-white shadow-lg">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-lg md:text-2xl font-bold">
            Crown & Clippers
          </h1>

          {/* Desktop menu */}
          <ul className="hidden md:flex space-x-6">
            {navLinks.map(link => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClassName}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <div
            className="md:hidden cursor-pointer relative z-50"
            onClick={toggleMenu}
          >
            {isOpen ? (
              <RiCloseLargeFill size={24} />
            ) : (
              <GiHamburgerMenu size={24} />
            )}
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black text-white z-40 flex flex-col items-center justify-center space-y-8 md:hidden">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              className="text-2xl font-semibold hover:text-gray-700"
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </>
  )
}

export default Navbar

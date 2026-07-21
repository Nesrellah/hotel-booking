'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NavBar = () => {
  const pathname = usePathname()

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Rooms', href: '/rooms' },
    { name: 'About Us', href: '/abouts' },
    { name: 'Contacts', href: '/contacts' },
  ]

  return (
    <div className="flex justify-between items-center p-8 max-w-7xl mx-auto">
      <Link href="/">
        <h1 className="text-2xl font-extrabold cursor-pointer">Vesper Hotel</h1>
      </Link>
      
      <div className="flex gap-6 font-bold">
        {navLinks.map((link) => {
          const isActive = pathname === link.href

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`cursor-pointer transition-colors duration-300 ${
                isActive ? 'text-[#BEAC8F]' : 'text-gray-800 hover:text-[#BEAC8F]'
              }`}
            >
              {link.name}
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default NavBar
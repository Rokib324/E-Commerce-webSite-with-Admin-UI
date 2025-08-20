import Image from 'next/image'
import Link from 'next/link'
import { Bell, HomeIcon, ShoppingBagIcon, ShoppingCart } from 'lucide-react'
import React from 'react'
import SearchBar from './SearchBar'

const Navbar = () => {
  return (
    <nav className='w-full flex justify-between items-center p-4 sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-gray-200'>
        {/* left */}
        <Link href="/" className='flex items-center gap-1'>
            <Image src="/logo.png" alt="Rokibs Mall" width={36} height={36} className='w-6 h-6 md:h-9 md:w-9'/>
            <p className='hidden md:block text-md font-medium tracking-wider uppercase'>Rokibs</p>
        </Link>
        {/* right */}
        <div className='flex items-center gap-6'>
            <SearchBar/>
            <Link href="/">
            <HomeIcon className='w-4 h-4 text-gray-600'/>
            </Link>
            <Bell className='w-4 h-4 text-gray-600'/>
            <ShoppingCart className='w-4 h-4 text-gray-600'/>
            <Link href="/">
            Sign In
            </Link>
        </div>
    </nav>
  )
}

export default Navbar
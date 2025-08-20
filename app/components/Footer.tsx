import Link from 'next/link'
import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div className='mt-16 flex flex-col gap-8 md:gap-0 items-center md:justify-between md:flex-row md:items-start bg-gray-800 p-8 rounded-lg text-white justify-center'>
        <div className='flex flex-col gap-4 items-center md:items-start'>
            <Link href="/" className='flex items-center'>
                <Image src="/logo.png" alt="Rokibs Mall" width={36} height={36} className='w-6 h-6 md:h-9 md:w-9'/>
                <p className='hidden md:block text-md text-white font-medium tracking-wider uppercase'>Rokibs</p>
            </Link>
            <p className='text-sm text-gray-400'> c 2025 Rokibs Mall</p>
            <p className='text-sm text-gray-400'>All rights reserved</p>
        </div>
        
        <div className='flex flex-col gap-4'>
            <h3 className='text-md font-medium tracking-wider uppercase'>Quick Links</h3>
            <Link href="/">Home</Link>
            <Link href="/">About</Link>
            <Link href="/">Contact</Link>
            <Link href="/">Terms of Service</Link>
            <Link href="/">Privacy Policy</Link>
        </div>

        <div className='flex flex-col gap-4'>
            <h3 className='text-md font-medium tracking-wider uppercase'>Quick Links</h3>
            <Link href="/">Home</Link>
            <Link href="/">About</Link>
            <Link href="/">Contact</Link>
            <Link href="/">Terms of Service</Link>
            <Link href="/">Privacy Policy</Link>
        </div>
        <div className='flex flex-col gap-4'>
            <h3 className='text-md font-medium tracking-wider uppercase'>Quick Links</h3>
            <Link href="/">Home</Link>
            <Link href="/">About</Link>
            <Link href="/">Contact</Link>
            <Link href="/">Terms of Service</Link>
            <Link href="/">Privacy Policy</Link>
        </div>
    </div>
  )
}

export default Footer
import { SearchIcon } from 'lucide-react'
import React from 'react'

const SearchBar = () => {
  return (
    <div className='flex items-center gap-2 border border-gray-200 rounded-lg p-2'>
        <SearchIcon className='w-6 h-6' />
        <input id='search' type="text" placeholder='Search...' className='w-full outline-none' />
    </div>
  )
}

export default SearchBar
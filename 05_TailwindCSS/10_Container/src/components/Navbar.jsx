import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full bg-gray-900 z-100 sticky top-0 left-0 px-[5%] py-3 flex items-center'>
      <div className="logo">
        <a href="#" className='text-3xl font-bold text-white'>Logo</a>
      </div>
      <div className="nav-links ml-auto">
        <ul className='flex items-center text-white gap-5'>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Gallary</a></li>
        </ul>
      </div>
      <div className="btn space-x-2 ml-10">
        <button className='px-3 py-2 rounded-3xl text-amber-100 bg-blue-500 font-bold text-1xl'>Login Now</button>
        <button className='px-5 py-2 rounded-3xl text-amber-100 bg-green-500 font-bold text-1xl'>Sign Up</button>
      </div>
    </div>
  )
}

export default Navbar

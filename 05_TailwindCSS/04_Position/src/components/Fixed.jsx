import React from 'react'

const Fixed = () => {
  return (
    <div className='bg-purple-800 h-screen w-full relative'>
        <h1 className='text-black text-[3rem] text-center'>Fixed Position</h1>
        <div className='navbar bg-gray-900 w-full py-2 px-[9%] flex justify-between items-center fixed top-0 left-0 z-100'>

            <div className="logo">
                <h1 className='text-amber-100 text-[2rem]'>Logo</h1>
            </div>

            <div className='nav-links'>
                <ul className='flex gap-5 text-white'>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Contact</a></li>
                    <li><a href="#">About</a></li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Fixed

import React from 'react'

const Gradient = () => {
  return (
    <div className='h-screen w-full'>
      <div className='h-full w-full bg-linear-to-br to-yellow-200 from-blue-500 flex justify-center items-center'>
        <h1 className='text-[4rem] text-green-700 font-medium'>Linear Gradient</h1>
      </div>
    </div>
  )
}

export default Gradient

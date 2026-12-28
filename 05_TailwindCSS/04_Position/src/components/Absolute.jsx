import React from 'react'

const Absolute = () => {
  return (
    <div className='bg-blue-600 h-screen w-full relative'>
      <h1 className='text-black text-[3rem] text-center'>Absolute Position</h1>
      <div className='bg-gray-100 h-[150px] w-[150px] absolute top-0 left-0'>div 1</div>
      <div className='bg-gray-300 h-[150px] w-[150px] absolute bottom-0 left-0'>div 2</div>
      <div className='bg-gray-600 h-[150px] w-[150px] absolute top-0 right-0'>div 3</div>
      <div className='bg-gray-800 h-[150px] w-[150px] absolute bottom-0 right-0'>div 4</div>
    </div>
  )
}

export default Absolute

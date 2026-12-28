import React from 'react'

const ZIndex = () => {
  return (
    <div className='bg-orange-600 h-screen w-screen relative'>
      <h1 className='text-black text-[3rem] text-center'>Z-index</h1>
      <div className='bg-gray-100 size-50 absolute left-10 z-15'>div 1</div>
      <div className='bg-gray-300 size-50 absolute left-20 z-5'>div 2</div>
      <div className='bg-gray-600 size-50 absolute left-30 z-10'>div 3</div>
      <div className='bg-gray-800 size-50 absolute left-40 z-50'>div 4</div>
    </div>
  )
}

export default ZIndex

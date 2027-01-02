import React from 'react'

const Font = () => {
  return (
    <div className='h-full w-full flex flex-col gap-2 justify-center items-center'>
      <p className='text-blue-800 font-thin'>Font Weight</p>
      <p className='font-light'>Font Weight</p>
      <p className='font-extralight'>Font Weight</p>
      <p className='font-medium'>Font Weight</p>
      <p className='font-normal'>Font Weight</p>
      <p className='font-bold'>Font Weight</p>
      <p className='font-semibold'>Font Weight</p>
      <p className='font-extrabold'>Font Weight</p>
      <p className='font-black'>Font Weight</p>
      <p className='font-sans'>Font Family</p>
      <p className='font-mono'>Font Family</p>
      <p className='font-serif'>Font Family</p>
      <p className='italic'>Font Style</p>
      <p className='not-italic'>Font Style</p>
    </div>
  )
}

export default Font

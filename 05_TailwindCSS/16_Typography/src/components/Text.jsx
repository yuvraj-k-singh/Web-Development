import React from 'react'

const Text = () => {
  return (
    <div className='h-full w-full flex flex-col gap-2 justify-center items-center'>
      <p className='text-blue-800'>Text Color</p>
      <p className='text-sm'>Text Size</p>
      <p className='text-base'>Text Size</p>
      <p className='text-md'>Text Size</p>
      <p className='text-lg'>Text Size</p>
      <p className='text-xl'>Text Size</p>
      <p className='text-2xl'>Text Size</p>
      <p className='text-3xl'>Text Size</p>
      <p className='capitalize'>Text Decoration</p>
      <p className='uppercase'>Text Decoration</p>
      <p className='lowercase'>Text Decoration</p>
    </div>
  )
}

export default Text

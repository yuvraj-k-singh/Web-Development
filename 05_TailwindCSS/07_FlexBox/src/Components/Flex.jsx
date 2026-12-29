import React from 'react'

const Flex = () => {
  return (
    <div className='h-screen w-full bg-black flex flex-row-reverse gap-5 justify-center items-center'>
      <div className='bg-blue-400 size-25'></div>
      <div className='bg-blue-500 size-25'></div>
      <div className='bg-blue-600 size-25'></div>
      <div className='bg-blue-700 size-25'></div>
      <div className='bg-blue-800 size-25'></div>
    </div>
  )
}

export default Flex

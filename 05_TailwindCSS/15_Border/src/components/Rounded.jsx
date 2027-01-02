import React from 'react'

const Rounded = () => {
  return (
    <div className='h-full w-full flex flex-col gap-2 justify-center items-center'>
      <div className='text-center p-4 size-25 border-4 rounded-full border-purple-800'>Border 6</div>

      <div className='text-center p-4 size-25 border-pink-700 border-4 rounded-3xl'>Border 7</div>

      <div className='text-center p-4 size-25 border-gray-800 border-4 rounded-es-3xl'>Border 8</div>

      <div className='text-center p-4 size-25 border-gray-800 border-4 rounded-es-3xl rounded-se-3xl'>Border 9</div>
    </div>
  )
}

export default Rounded

import React from 'react'

const Border = () => {
  return (
    <div className='h-full w-full flex flex-col gap-2 justify-center items-center'>
      <div className='text-center p-4 w-56 border'>Border 1</div>

      <div className='text-center p-4 w-56 border-4'>Border 2</div>

      <div className='text-center p-4 w-56 border-4 border-amber-400'>Border 3</div>

      <div className='text-center p-4 w-56 border-4 border-t-amber-700 border-b-red-950 border-l-blue-700 border-r-lime-200'>Border 4</div>

      <div className='text-center p-4 w-56 border-t-2 border-b-4 border-l-3 border-r-6 border-gray-800'>Border 5</div>
    </div>
  )
}

export default Border

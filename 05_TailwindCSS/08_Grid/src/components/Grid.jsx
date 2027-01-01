import React from 'react'

const Grid = () => {
  return (
    <div className='bg-red-300 h-full w-full grid grid-cols-2 grid-rows-2 gap-2'>
      <div className='h-full w-full bg-amber-500'></div>
      <div className='h-full w-full bg-amber-400'></div>
      <div className='h-full w-full bg-amber-300'></div>
      <div className='h-full w-full bg-blue-400'></div>
    </div>
  )
}

export default Grid

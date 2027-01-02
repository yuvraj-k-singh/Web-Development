import React from 'react'

const BorderStyle = () => {
  return (
    <div className='h-full w-full flex flex-col gap-2 justify-center items-center'>
      <div className='text-center p-4 size-25 border-solid border-4 border-blue-600'>Border 10</div>

      <div className='text-center p-4 size-25 border-dotted border-4 border-blue-600'>Border 11</div>

      <div className='text-center p-4 size-25 border-double border-4 border-blue-600'>Border 12</div>

      <div className='text-center p-4 size-25 border-none border-4 border-blue-600'>Border 13</div>

      <div className='text-center p-4 size-25 border-dashed border-4 border-blue-600'>Border 14</div>
    </div>
  )
}

export default BorderStyle

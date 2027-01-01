import React from 'react'

const Display = () => {
  return (
    <div className='h-full w-full bg-amber-300 p-2 space-y-2'>
        <span className='bg-orange-500 block text-center font-medium text-2xl py-2'>Span Tag - Inline</span>
        <h1 className='bg-blue-400 inline text-center font-medium text-2xl px-2'>Heading Tag - Block</h1>
        <a href="#" className='bg-gray-600 inline-block px-7 py-2 ml-2 rounded-2xl text-center font-medium text- 1xl text-white'>Inline-Block</a>
        <div className='size-40 bg-amber-600 text-center hidden'>
            <h1>Hello, World 1!</h1>
        </div>
        <div className='size-40 bg-amber-600 text-center'>
            <h1>Hello, World 2!</h1>
        </div>
    </div>
  )
}

export default Display

import React from 'react'

const App = () => {
  return (
    <div className='h-screen w-full p-3 flex flex-col justify-center items-center gap-5'>
      <div className='h-35 w-100 border-2 bg-amber-400 flex flex-col justify-center items-center'>
        <h1 className='text-gray-800 text-2xl font-bold'>Bounce</h1>
        <div className='size-15 rounded-full bg-blue-600 border-2 border-amber-100 animate-bounce mt-11'></div>
      </div>

      <div className='h-35 w-100 border-2 bg-amber-400 flex flex-col justify-center items-center gap-5'>
        <h1 className='text-gray-800 text-2xl font-bold'>Spin</h1>
        <div className='size-12 rounded bg-blue-600 border-2 border-amber-100 animate-spin'></div>
      </div>

      <div className='h-35 w-100 border-2 bg-amber-400 flex flex-col justify-center items-center gap-5'>
        <h1 className='text-gray-800 text-2xl font-bold'>Ping</h1>
        <div className='size-7 rounded bg-blue-600 border-2 border-amber-100 animate-ping'></div>
      </div>

      <div className='h-35 w-100 border-2 bg-amber-400 flex flex-col justify-center items-center gap-5'>
        <h1 className='text-gray-800 text-2xl font-bold'>Pulse</h1>
        <div className='size-15 rounded bg-blue-600 border-2 border-amber-100 animate-pulse'></div>
      </div>
    </div>
  )
}

export default App

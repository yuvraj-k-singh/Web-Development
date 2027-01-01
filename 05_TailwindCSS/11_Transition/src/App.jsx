import React from 'react'

const App = () => {
  return (
    <div className='h-screen w-full grid grid-rows-2 grid-cols-2 gap-2 p-2'>
      <div className='h-full w-full bg-blue-400 hover:bg-gray-600 transition-all duration-100 ease-in'></div>
      <div className='h-full w-full bg-blue-500 hover:bg-yellow-700 transition-all duration-300 linear'></div>
      <div className='h-full w-full bg-blue-600 hover:bg-purple-800 transition-all duration-300 ease-in-out'></div>
      <div className='h-full w-full bg-blue-700 hover:bg-pink-900 transition-all duration-800 linear delay-800'></div>
    </div>
  )
}

export default App

import React from 'react'

const App = () => {
  return (
    <div className='h-screen w-full bg-gray-800 p-15 space-x-2 space-y-5'>
      <h1 className='text-center text-2xl font-bold text-white'>Tailwind Transform</h1>
      <button className='px-5 py-2 rounded-2xl bg-orange-500 font-bold text-white text-center transition-all duration-700 linear hover:translate-x-100'>Translate-X</button>
      <button className='px-5 py-2 rounded-2xl bg-orange-500 font-bold text-white text-center transition-all duration-700 linear hover:-translate-x-30'>Translate-X</button>

      <button className='px-5 py-2 rounded-2xl bg-orange-500 font-bold text-white text-center transition-all duration-700 linear hover:translate-y-50'>Translate-Y</button>
      <button className='px-5 py-2 rounded-2xl bg-orange-500 font-bold text-white text-center transition-all duration-700 linear hover:-translate-y-25'>Translate-Y</button>

      <button className='px-5 py-2 rounded-2xl bg-orange-500 font-bold text-white text-center transition-all duration-700 linear hover:scale-75'>Scale</button>

      <button className='px-5 py-2 rounded-2xl bg-orange-500 font-bold text-white text-center transition-all duration-700 linear hover:rotate-45'>Rotate</button>
      <button className='px-5 py-2 rounded-2xl bg-orange-500 font-bold text-white text-center transition-all duration-700 linear hover:-rotate-45'>Rotate</button>

      <button className='px-5 py-2 rounded-2xl bg-orange-500 font-bold text-white text-center transition-all duration-700 linear hover:skew-6'>Skew</button>
      <button className='px-5 py-2 rounded-2xl bg-orange-500 font-bold text-white text-center transition-all duration-700 linear hover:skew-x-6'>Skew</button>
      <button className='px-5 py-2 rounded-2xl bg-orange-500 font-bold text-white text-center transition-all duration-700 linear hover:skew-y-6'>Skew</button>
    </div>
  )
}

export default App

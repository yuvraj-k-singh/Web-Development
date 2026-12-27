import React from 'react'

const App = () => {
  return (
    <div className='space-y-5'>
      <div className='width space-y-2 p-2 bg-pink-700'>
        <div className='bg-amber-800 w-full'>Full Width</div>
        <div className='bg-green-200 w-screen'>Screen Width</div>
        <div className='bg-orange-200 w-1/2'>50% Width</div>
        <div className='bg-orange-500 w-fit'>Fit content Width</div>
        <div className='bg-yellow-500 w-[50%]'>Custom Width</div>
        <div className='bg-yellow-800 w-auto'>Auto Width</div>
      </div>

      <div className='height space-y-2 p-2 bg-pink-300 h-screen'>
        <div className='bg-amber-800 h-full'>Full Height</div>
        <div className='bg-green-200 h-screen'>Screen Height</div>
        <div className='bg-orange-200 h-1/2'>50% Height</div>
        <div className='bg-orange-500 h-fit'>Fit content Height</div>
        <div className='bg-yellow-500 h-[70%]'>Custom Height</div>
        <div className='bg-yellow-800 h-auto'>Auto Height</div>
        <div className='bg-yellow-800 h-dvh'>Dynamic Viewport Height</div>
      </div>
    </div>
  )
}

export default App
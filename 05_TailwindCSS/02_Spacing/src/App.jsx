import React from 'react'

const App = () => {
  return (
    <div className='space-y-5'>
      <div className='padding bg-emerald-950 px-2 py-3'>
        <h1 className='bg-yellow-200 p-5'>All side Padding</h1>
        <h1 className='bg-orange-600 px-25'>Horizontal Padding 2</h1>
        <h1 className='bg-purple-500 py-4'>Vertical padding 3</h1>
        <h1 className='bg-cyan-800 pt-2 pl-15 pb-10 pr-6'>Custom Padding</h1>
        <h1 className='bg-purple-800 p-3.75'>Custom Padding Size</h1>
      </div>

      <div className="margin bg-orange-950 px-2 py-3">
        <h1 className='bg-yellow-200 m-5'>All side Margin</h1>
        <h1 className='bg-orange-600 mx-3'>Horizontal Margin 2</h1>
        <h1 className='bg-purple-500 my-4'>Vertical Margin 3</h1>
        <h1 className='bg-cyan-800 mt-2 ml-15 mb-10 mr-6'>Custom Margin</h1>
        <div className='w-full bg-red-800'>
          <h1 className='bg-purple-800 mx-auto w-fit'>Horizontal Margin Auto</h1>
        </div>
      </div>

      <div className="child-spacing space-y-2 bg-amber-300 py-2 px-1">
        <h1 className='bg-rose-500'>Child 1</h1>
        <h1 className='bg-green-500'>Child 2</h1>
        <h1 className='bg-gray-900'>Child 3</h1>
      </div>
    </div>
  )
}

export default App

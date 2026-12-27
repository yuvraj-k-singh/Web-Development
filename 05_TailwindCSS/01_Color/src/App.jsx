import React from 'react'

const App = () => {
  return (
    <div className='parent'>
      <h1 className='text-red-600 bg-gray-800 '>Text Color</h1>
      <h2 className='line-through decoration-amber-400'>Text Decoration</h2>
      <p className='bg-blue-500'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repellendus voluptas placeat aliquam, consectetur obcaecati facilis! Dolores quam aut officia neque!</p>
      <div>
        <button className='border-red-700 border-4 p-2'>Border Color</button>
        <button className='outline-green-600 outline-8 ml-2 bg-purple-800 text-yellow-50'>Outline Color</button>
      </div>
    </div>
  )
}

export default App

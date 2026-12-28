import React from 'react'

const Relative = () => {
  return (
    <div className='bg-amber-600 h-screen w-full'>
      <h1 className='text-black text-[3rem] text-center'>Relative Position</h1>
      <div className='bg-blue-200 size-20 relative left-100'>div 1</div>
      <div className='bg-blue-400 size-20 relative top-5 left-50'>div 2</div>
      <div className='bg-blue-800 size-20 relative bottom-25'>div 3</div>
      <div className='bg-green-900 size-20 relative top-15 left-150'>div 4</div>
    </div>
  )
}

export default Relative

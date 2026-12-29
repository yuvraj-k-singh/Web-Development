import React from 'react'

const Box_Shadow = () => {
  return (
    <div className='h-screen w-screen flex justify-center items-center'>
      <div className='h-[480px] w-[360px] bg-white flex justify-center items-center rounded-2xl shadow-[0px_12px_28px_0px_rgba(0,0,0,0.2),0px_2px_4px_0px_rgba(0,0,0,0.1),inset_0px_0px_0px_1px_rgba(255,255,255,0.05)]'>
        <h1 className='text-[3rem] text-blue-800 font-medium'>Box Shadow</h1>
      </div>
    </div>
  )
}

export default Box_Shadow
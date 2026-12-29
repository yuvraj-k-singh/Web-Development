import React from 'react'

const Invert = () => {
  return (
    <div className='h-screen w-full bg-orange-400 flex justify-center items-center flex-col'>
        <h1 className='text-gray-800 text-[2.5rem] font-medium'>Invert</h1>
        <div className='h-[450px] w-[50%] bg-[url(https://wallpapers.com/images/featured/iron-man-ouqxo5w2b59h0042.jpg)] bg-center bg-no-repeat bg-cover invert-100'></div>
    </div>
  )
}

export default Invert

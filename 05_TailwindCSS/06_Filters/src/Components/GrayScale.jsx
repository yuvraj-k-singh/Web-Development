import React from 'react'

const GrayScale = () => {
  return (
    <div className='h-screen w-full bg-green-600 flex justify-center items-center flex-col'>
      <h1 className='text-gray-800 text-[2.5rem] font-medium'>GrayScale</h1>
      <div className='h-[450px] w-[50%] bg-[url(https://wallpapers.com/images/featured/iron-man-ouqxo5w2b59h0042.jpg)] bg-center bg-no-repeat bg-cover grayscale-100'></div>
    </div>
  )
}

export default GrayScale

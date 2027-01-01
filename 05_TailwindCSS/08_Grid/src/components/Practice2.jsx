import React from 'react'

const Practice2 = () => {
  return (
    <div className='h-full w-full bg-white flex flex-col gap-2 p-4 justify-center items-center'>
        <h1 className='font-medium text-2xl'>Tailwind GRID Layout 2</h1>
        <div className='h-full w-full grid grid-rows-6 grid-cols-5 gap-1'>
            <div className='h-full w-full bg-blue-300 row-span-6 flex justify-center items-center text-1xl font-bold border-2'>Navbar</div>
            <div className='h-full w-full bg-blue-300 col-span-4 flex justify-center items-center text-1xl font-bold border-2'>Header</div>
            <div className='h-full w-full bg-blue-300 row-span-4 col-span-3 flex justify-center items-center text-1xl font-bold'>Article</div>
            <div className='h-full w-full bg-blue-300 row-span-4 flex justify-center items-center text-1xl font-bold border-2'>Ads</div>
            <div className='h-full w-full bg-blue-300 col-span-4 flex justify-center items-center text-1xl font-bold border-2'>Footer</div>
        </div>
    </div>
  )
}

export default Practice2

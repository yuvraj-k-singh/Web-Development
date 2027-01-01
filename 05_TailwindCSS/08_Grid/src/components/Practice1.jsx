import React from 'react'

const Practice1 = () => {
  return (
    <div className='h-full w-full bg-white flex flex-col gap-2 p-4 justify-center items-center'>
        <h1 className='font-medium text-2xl'>Tailwind GRID Layout 1</h1>
        <div className='h-full w-full grid grid-rows-4 grid-cols-5 gap-1'>
            <div className='bg-amber-300 h-full w-full col-span-5 flex justify-center items-center text-1xl font-bold border-2'>Header</div>
            <div className='bg-amber-300 h-full w-full row-span-2 flex justify-center items-center text-1xl font-bold border-2'>Sidebar</div>
            <div className='bg-amber-300 h-full w-full col-span-4 flex justify-center items-center text-1xl font-bold border-2'>Content 1</div>
            <div className='bg-amber-300 h-full w-full col-span-2 flex justify-center items-center text-1xl font-bold border-2'>Content 2</div>
            <div className='bg-amber-300 h-full w-full col-span-2 flex justify-center items-center text-1xl font-bold border-2'>Content 3</div>
            <div className='bg-amber-300 h-full w-full col-span-5 flex justify-center items-center text-1xl font-bold border-2'>Footer</div>
        </div>
    </div>
  )
}

export default Practice1

import React from 'react'

const DefaultDark = () => {
  return (
    <div className='h-full w-full flex flex-col gap-2 justify-center items-center dark:bg-black dark:text-white'>
        <div className='p-2 border-2 rounded-sm w-1/2'>
            <h1 className='text-center font-bold text-3xl'>Default Dark Mode</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum cum debitis rem voluptatum reiciendis voluptatibus nesciunt, dolorum maxime libero voluptate ut iure officiis quia delectus fugiat. Explicabo dicta praesentium doloremque?
            Deserunt, doloremque? Excepturi tempora vitae consequuntur qui assumenda minus repellendus tempore minima expedita alias. Tenetur tempore dicta asperiores libero inventore dignissimos eligendi molestias voluptate, sed ad officia alias, porro iste?</p>
        </div>

        <div className='p-2 border-2 rounded-sm w-1/2'>
            <h1 className='text-center font-bold text-3xl'>Div 2</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum cum debitis rem voluptatum reiciendis voluptatibus nesciunt, dolorum maxime libero voluptate ut iure officiis quia delectus fugiat.</p>
        </div>

        <div className='w-1/2 px-5 py-2 flex justify-around'>
            <button className='px-4 py-1 bg-amber-500 text-[1.2rem] rounded-full border-2'>Login</button>
            <button className='px-2 py-1 bg-amber-500 text-[1.2rem] rounded-full border-2'>Register</button>
        </div>
    </div>
  )
}

export default DefaultDark

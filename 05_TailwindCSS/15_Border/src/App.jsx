import React from 'react'
import Border from './components/Border'
import Rounded from './components/Rounded'
import BorderStyle from './components/BorderStyle'

const App = () => {
  return (
    <div className='h-screen w-full py-2'>
      <Border />
      <Rounded />
      <BorderStyle />
    </div>
  )
}

export default App

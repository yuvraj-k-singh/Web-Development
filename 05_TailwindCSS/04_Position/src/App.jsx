import React from 'react'
import Relative from './components/Relative'
import Absolute from './components/Absolute'
import Fixed from './components/Fixed'
import ZIndex from './components/ZIndex'

const App = () => {
  return (
    <div>
      <Relative />
      <Absolute />
      <Fixed />
      <ZIndex />
    </div>
  )
}

export default App

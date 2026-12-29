import React from 'react'
import Blur from './Components/Blur'
import Brightness from './Components/Brightness'
import GrayScale from './Components/GrayScale'
import Opacity from './Components/Opacity'
import Hue from './Components/Hue'
import Invert from './Components/Invert'

const App = () => {
  return (
    <div>
      <Blur />
      <Brightness />
      <GrayScale />
      <Opacity />
      <Hue />
      <Invert />
    </div>
  )
}

export default App

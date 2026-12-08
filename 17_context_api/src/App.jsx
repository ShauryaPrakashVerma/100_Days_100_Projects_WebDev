import React, { useState } from 'react'
import Navbar from './Navbar'

const App = () => {

  const [theme, settheme] = useState("green")

  const changeTheme = (theme)=> {
    settheme(theme)
    console.log('value in app.jsx of theme is',theme)
  }

  return (
    <div>
      <Navbar theme={theme} changeTheme={changeTheme} />
      <div className='text-white'>Hello Ji</div>
    </div>

  )
}

export default App
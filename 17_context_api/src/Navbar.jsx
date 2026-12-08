import React, { useState } from 'react'

const Navbar = () => {

    const [newTheme, setnewTheme] = useState('dark')

    const submitHandler = (e) => {
        e.preventDefault()
        console.log("form submitted")
        setnewTheme('')
    }

    const clickHandler = () => {
        console.log("clicked")
    }

  return (
      <div className='h-screen w-full bg-black p-10'>
          <form onSubmit={(e) => {
              submitHandler(e)
          }}>
              <input onChange={(e) => {
                  setnewTheme(e.target.value)
                  console.log(e.target.value)
              }} value={newTheme} type="text" placeholder='Enter the theme here' className='bg-white h-10'/>
              <button onClick={() => {
                  clickHandler()
              }} className='bg-green-500 px-3 py-2 rounded text-white m-2'>Submit</button>
          </form>
    </div>
  )
}

export default Navbar
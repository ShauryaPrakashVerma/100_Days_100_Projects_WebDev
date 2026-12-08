import React, { useState } from 'react'

const Navbar = (props) => {

    const [newTheme, setnewTheme] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        console.log("form submitted")
        props.changeTheme(newTheme)
        setnewTheme('')
    }

    const clickHandler = () => {
        console.log(props.theme)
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
              <button className='bg-green-500 px-3 py-2 rounded text-white m-2'>Submit</button>
          </form>

          <button onClick={() => {
              clickHandler()
          }} className='bg-green-500 px-3 py-2 rounded text-white m-2'>Check Theme</button>


    </div>
  )
}

export default Navbar
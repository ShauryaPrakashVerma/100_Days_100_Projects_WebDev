import React, { useState } from 'react'

const App = () => {

  const [name, setname] = useState("")

  const submitHandler = (e) => {
    e.preventDefault()
    console.log("Form submitted")
    setname("")
  }


  return (
    <div className='bg-black h-screen w-full p-10'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input onChange={(e) => {
          setname(e.target.value)
          console.log(e.target.value)
        }} value={name} type="text" placeholder='Enter Name here' className='bg-gray-200 h-10 rounded px-5 '/>

        <button className='bg-green-400 h-10 px-4 py-2 rounded mx-3 active:bg-green-700'>Submit</button>
      </form>
    </div>
  )
}

export default App
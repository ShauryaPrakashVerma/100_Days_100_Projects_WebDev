import React, { useState } from 'react'

const App = () => {

  const [name, setname] = useState("")

  function submitHandler(e) {
    e.preventDefault()
    console.log("Form submitted")
    localStorage.setItem("name123", name)
    setname("")

  }


  return (
    <div className='h-screen w-full bg-black p-10'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input onChange={(e) => {
          setname(e.target.value)
          console.log(e.target.value)
        }} value={name} type="text" placeholder='Enter name here' className='bg-gray-50 h-10 px-3 rounded'/>
        <button className='bg-green-500 m-2 px-3 py-2 rounded'>Submit</button>
      </form>
      <button>Get localStorage</button>
    </div>
  )
}

export default App
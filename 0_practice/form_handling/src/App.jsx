import React from 'react'

const App = () => {

  const submitHandler = (e) => {
    e.preventDefault()
    console.log("Form submitted")
  }

  

  return (
    <div className='w-full h-screen bg-gray-500 p-10'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input onChange={(e) => {
          console.log(e.target.value)
        }} type="text" placeholder='Enter Name here' className='border bg-white h-12 rounded px-2'/>
        <button className='bg-green-600 text-white px-5 py-3 mx-2 rounded active:bg-green-800'>Submit</button>
      </form>
    </div>
  )
}

export default App
import React from 'react'

const App = () => {
  return (
    <div className='bg-gray-500 flex items-center'>
      <form className='h-screen w-full'>
        <input type="text" placeholder='Enter name here' className=' border'/>
        <input type="text" placeholder='Enter name here'/>
        <input type="text" placeholder='Enter name here' />

        <button className=' bg-green-600 px-4 py-3 rounded-md'>Submit form</button>
      </form>
    </div>
  )
}

export default App
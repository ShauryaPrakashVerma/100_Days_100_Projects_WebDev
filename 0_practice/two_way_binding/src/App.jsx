import React, { useState } from 'react'

const App = () => {

  // const submitHandler = (e) => {
  //   e.preventDefault()
  //   console.log("Form submitted")
  // }


  function submitHandler(e) {
    // e is the event object, ReactSynthetic Event
    e.preventDefault()
    console.log('Form submitted')
    setname("")
  }

  const [name, setname] = useState('')

  return (
    <div className='h-screen w-full bg-gray-600 p-10'>

      {/* // here we have to pass the reference of the function not call the function submitHandler(e) is calling the fucntion not passing the reference of it */}
      {/* <form onSubmit={submitHandler}>  */}
      {/* <form onSubmit={submitHandler(e)}>  ------- wrong   */}

      {/* the e is passed automatically when the fucntion is invoked -------------
            
            1st is correct bcz that fucntion is correctly invoked and event handler is automatically passed 
            2nd is wrong bcz this is fucntion calling and instead runs the function
            3rd is correct bcz in this arrow fucniton is involved which is a wrapper of another fucniton inside it, the arrow fucntion is the one being invoked
              so to the event handler passed to arrow fucntion is later passed to the functioned wrapped inside it.
        
      */}
      <form onSubmit={(e) => {submitHandler(e)}}>    
        
        <input onChange={(e) => {
          setname(e.target.value)
          console.log(e.target.value)
        }} value={name} type="text" placeholder='Enter name here' className='h-10 border bg-white p-3 rounded-xl '/>
        <button className='m-2 bg-green-600 px-4 py-2 rounded-xl text-white active:bg-green-700'>Submit</button>
      </form>

    </div>
  )
}

export default App



// input has two attributes- value and on change

// in two way binding our aim is to not directly insert text into the form instead interact with react which in turn will insert text into the field

import React, { use, useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  // State updates in React are asynchronous
// Right after calling setimlist(...), imlist inside clickHandler still holds its old value ([]) from the current render. It won't reflect the new data until React re-renders. To inspect the fetched array immediately, log value.data (or log imlist inside the component body / a useEffect).

  const [imlist, setimlist] = useState([])

  useEffect(function () {
    clickHandler()
  },[])

  const clickHandler = async () => {
    let value = await axios.get('https://picsum.photos/v2/list?page=2&limit=100')
    setimlist(value.data)
    console.log(imlist)
  }

  return (
    <div className='bg-black h-screen w-full'>

      <button onClick={
        () => {
          clickHandler()
        }
      } className='bg-green-600 h-10 rounded px-3 text white'>Get Images</button>
    </div>
  )
}

export default App
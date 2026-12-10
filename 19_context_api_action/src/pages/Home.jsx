import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate = useNavigate()


  return (
    <div className='h-screen w-full bg-black flex flex-col justify-center items-center gap-10'>
      <h2 className='text-white text-6xl'>Welcome to LIBAAZ</h2>
      <div className='flex gap-10'>
        <button className='text-white bg-green-500 px-5 py-2 rounded-2xl active:bg-green-800 text-2xl' onClick={() => {
          navigate('/men')
         }}>MENS</button>
        <button className='text-white bg-green-500 px-5 py-2 rounded-2xl active:bg-green-800 text-2xl' onClick={() => {
          navigate('/women')
        }}>WOMEN</button>
      </div>
      


    </div>
  )
}

export default Home
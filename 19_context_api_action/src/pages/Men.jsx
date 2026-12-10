import React, { useContext, useEffect } from 'react'
import { DataContextProvider } from '../context/DataContext'

const Men = () => {


  const { data, loading } = useContext(DataContextProvider)
  
  useEffect(() => {
    console.log(data)
  }, [])
  

  return (
    <div>Men</div>
  )
}

export default Men
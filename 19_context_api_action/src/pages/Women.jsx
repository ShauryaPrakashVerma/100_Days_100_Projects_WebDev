import React, { useContext, useEffect } from 'react'
import { DataContextProvider } from '../context/DataContext'

const Women = () => {
  const { data, loading } = useContext(DataContextProvider);

  useEffect(() => {
    console.log(data);
  }, []);

  return <div>Women</div>;
};

export default Women;

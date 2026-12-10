import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const DataContextProvider = createContext(null);

const DataContext =(props) => {
    
    const [data, setData] = useState([])
    const [loading, setloading] = useState(true)

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get("https://fakestoreapi.com/products");
                setData(response.data);
            }
            catch (error) {
                console.error("Failed to fetch products:", error);
            }
            finally {
                setloading(false)
            }
        }
        fetchProducts();
    }, []);
    

  return (
    <DataContextProvider.Provider value={{data, loading}}>
      {props.children}
    </DataContextProvider.Provider>
  );
};

export default DataContext;

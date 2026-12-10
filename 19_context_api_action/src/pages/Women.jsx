import React, { useContext, useEffect } from "react";
import { DataContextProvider } from "../context/DataContext";

const Men = () => {
  const { data, loading } = useContext(DataContextProvider);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="h-12 w-12 rounded-full border-4 border-gray-300 border-t-green-500 animate-spin"/>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 justify-center items-center p-4">
      <h2 className="text-3xl font-serif">Women's Collection</h2>
      <div className="flex flex-wrap justify-center-safe items-start gap-4">
        {data.map((item) => (
          <div
            key={item.id}
            className="h-100 w-70 flex flex-col justify-evenly items-center bg-gray-300 rounded-2xl"
          >
            <img src={item.image} alt="" className="h-40" />
            <p className="text-2xl font-bold">₹{item.price}</p>
            <a href="">{item.title}</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Men;

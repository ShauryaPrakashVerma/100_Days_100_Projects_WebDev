import React, { useContext, useEffect } from "react";
import { DataContextProvider } from "../context/DataContext";

const Men = () => {
  const { data, loading } = useContext(DataContextProvider);
  console.log("Men render ->", { loading, data });

  if (loading) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="flex flex-col gap-5 justify-center items-center p-4">
      <h2 className="text-3xl font-serif">Men's Collection</h2>
      <div className="flex flex-wrap justify-between items-start gap-4">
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

import React, { useContext } from "react";
import { ThemeDataContext } from "./context/ThemeContext";

const Store = () => {
  const { name } = useContext(ThemeDataContext);
  return (
    <div>
      Store
      <h1>{name}</h1>
    </div>
  );
};

export default Store;

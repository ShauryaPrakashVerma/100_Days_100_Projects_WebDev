import React, { useContext } from "react";
import { ThemeDataContext } from "./context/ThemeContext.jsx";
import Store from "./store.jsx";

const App = () => {
  const {name} = useContext(ThemeDataContext);

  return (
    <div>
      <h1>{name}</h1>
      <Store/>
    </div>
  );
};

export default App;

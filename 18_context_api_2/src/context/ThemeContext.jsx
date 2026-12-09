import React, { createContext, useState } from "react";

export const ThemeDataContext = createContext(null);

const ThemeContextProvider = (props) => {
  const [name] = useState("Shaurya");

  return (
    <div>
      <ThemeDataContext.Provider value={{ name }}>
        {props.children}
      </ThemeDataContext.Provider>
    </div>
  );
};

export default ThemeContextProvider;

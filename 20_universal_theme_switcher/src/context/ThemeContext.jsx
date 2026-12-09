import React, { createContext, useState } from "react";

export const ThemeDataContext = createContext("null");

const ThemeContext = (props) => {
  const [globalTheme, setGlobalTheme] = useState("yellow");

  return (
    <ThemeDataContext.Provider value={{globalTheme, setGlobalTheme}}>
      {props.children}
    </ThemeDataContext.Provider>
  );
};

export default ThemeContext;

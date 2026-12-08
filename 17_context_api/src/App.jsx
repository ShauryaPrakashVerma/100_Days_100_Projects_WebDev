import React, { useState } from "react";
import Navbar from "./Navbar";

const App = () => {
  const [theme, settheme] = useState("white");

  const changeTheme = (theme) => {
    settheme(theme);
    console.log("value in app.jsx of theme is", theme);
  };

  return (
    <div className='h-screen w-full bg-black p-10'>
      <Navbar theme={theme} changeTheme={changeTheme} />
      <div className="h-100 w-100" style={{background:theme}}></div>
    </div>
  );
};

export default App;

import React, { useContext, useState } from "react";
import {ThemeDataContext} from "../context/ThemeContext";

const Careers = () => {
  const {globalTheme, setGlobalTheme} = useContext(ThemeDataContext);
  const [theme, settheme] = useState("green");
  return (
    <div>
      <p className="text-white">Careers</p>
      <div className="h-100 w-100" style={{ background: globalTheme }}></div>
      <button
        onClick={() => {
          console.log(globalTheme);
          console.log("Change theme");
          if (globalTheme === "red") {
            setGlobalTheme("yellow");
          } else {
            setGlobalTheme("red");
          }
        }}
        className="bg-green-500 px-2 rounded active:cursor-pointer active:bg-green-800"
      >
        Theme Switch
      </button>
    </div>
  );
};

export default Careers;

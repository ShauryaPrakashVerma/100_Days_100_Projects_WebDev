import React, { useState } from "react";

const Careers = () => {
  const [theme, settheme] = useState("green");
  return (
    <div>
      <p className="text-white">About</p>
      <div className="h-100 w-100" style={{ background: theme }}></div>
      <button
        onClick={() => {
          console.log("Change theme");
          if (theme === "red") {
            settheme("yellow");
          } else {
            settheme("red");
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

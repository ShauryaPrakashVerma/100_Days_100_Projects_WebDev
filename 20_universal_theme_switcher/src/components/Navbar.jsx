import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { ThemeDataContext } from "../context/ThemeContext";

const Navbar = () => {

  const {globalTheme, setGlobalTheme} = useContext(ThemeDataContext)

  return (
    <div className="h-30 w-full bg-gray-500 p-4 flex justify-between items-center">
      <h2 className="text-4xl">TESTING</h2>
          <div className="w-2/4 flex justify-between text-xl">
              <NavLink to='/about'>About</NavLink>
              <NavLink to='/careers'>Careers</NavLink>
              <NavLink to='/profile'>Profile</NavLink>
        <button onClick={() => {
          setGlobalTheme(globalTheme === "red"? "yellow" : "red")
        }} className="bg-green-500 px-2 rounded active:cursor-pointer active:bg-green-800">Theme Switch</button>
      </div>
    </div>
  );
};

export default Navbar;

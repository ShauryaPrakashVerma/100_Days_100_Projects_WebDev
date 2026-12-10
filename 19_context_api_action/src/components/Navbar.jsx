import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const navStyle = ({ isActive }) =>
    `px-3 py-1 rounded transition ${
      isActive
        ? "bg-green-500 text-black font-semibold"
        : "text-white hover:text-green-300"
    }`;

  return (
    <div className="h-20 w-full bg-gray-700 flex justify-between items-center px-10 ">
      <h2 className="text-3xl text-white font-serif">LIBAAZ</h2>

      <div className="flex gap-10">
        <NavLink to="/men" className={navStyle}>Men</NavLink>
        <NavLink to="/women" className={navStyle}>Women</NavLink>
        <NavLink to="about" className={navStyle}>About</NavLink>
        <NavLink to="contact" className={navStyle}>Contact Us</NavLink>
      </div>
    </div>
  );
};

export default Navbar;

import { SunMoon } from "lucide-react";
import React, { useState } from "react";

const Navbar = (props) => {
  const [newTheme, setnewTheme] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("form submitted");
    props.changeTheme(newTheme);
    setnewTheme("");
  };

  const clickHandler = () => {
      props.changeTheme(props.theme === "black" ? "white" : "black");
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        <input
          onChange={(e) => {
            setnewTheme(e.target.value);
            console.log(e.target.value);
          }}
          value={newTheme}
          type="text"
          placeholder="Enter the theme here"
          className="bg-white h-10"
        />
        <button className="bg-green-500 px-3 py-2 rounded text-white m-2">
          Submit
        </button>
      </form>

      <SunMoon
        onClick={() => {
          clickHandler();
        }}
        style={{
          backgroundColor: props.theme === "black" ? "#262626" : "#e5e5e5",
          color: props.theme === "black" ? "#ffffff" : "#000000",
        }}
        className="m-2 h-10 w-20 p-1 rounded-full active:h-20 cursor-pointer"
      />
    </div>
  );
};

export default Navbar;

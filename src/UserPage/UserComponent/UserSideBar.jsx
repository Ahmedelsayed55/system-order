import React from "react";
import { ImProfile } from "react-icons/im";
import {
  MdOutlineBorderColor,
  MdOutlineLogout,
  MdProductionQuantityLimits,
} from "react-icons/md";
import { NavLink, useNavigate } from "react-router-dom";

const UserSideBar = () => {
    const Navigate =useNavigate()
  return (
    <div className="flex flex-col py-10 px-4 h-screen">
      <div className="flex flex-col gap-5 ">
        <NavLink
          to="/"
          className={({ isActive }) =>
            ` shadow shadow-blue-300 flex gap-3 items-center py-3 px-6 rounded active:scale-105   ${isActive ? "bg-linear-to-bl from-[#051131] to-[#0c1b44] border-l-4 border-l-purple-500" : ""}`
          }
        >
          <MdOutlineBorderColor /> Create Order
        </NavLink>
        <NavLink
          to="/order"
          className={({ isActive }) =>
            ` shadow shadow-blue-300 flex gap-3 items-center py-3 px-6 rounded active:scale-105   ${isActive ? "bg-linear-to-bl from-[#051131] to-[#0c1b44] border-l-4 border-l-purple-500" : ""}`
          }
        >
          <MdProductionQuantityLimits /> Order
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            ` shadow shadow-blue-300 flex gap-3 items-center py-3 px-6 rounded active:scale-105   ${isActive ? "bg-linear-to-bl from-[#051131] to-[#0c1b44] border-l-4 border-l-purple-500" : ""}`
          }
        >
          <ImProfile /> Profile
        </NavLink>
      </div>
        <div className="grow"></div>
      <div className="flex flex-col ">
          <button onClick={()=>{
            localStorage.removeItem("token");
            localStorage.removeItem("user")
            Navigate("/login")
          }} className=" shadow shadow-blue-300 flex gap-3 items-center py-3 px-6 rounded active:scale-105 cursor-pointer"> <MdOutlineLogout /> Log Out</button>
      </div>
    </div>
  );
};

export default UserSideBar;

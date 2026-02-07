import React from 'react'
import { FaUsersCog } from 'react-icons/fa';
import { GiMatterStates } from 'react-icons/gi';
import { LuLayoutDashboard } from 'react-icons/lu';
import { MdOutlineLogout, MdProductionQuantityLimits } from 'react-icons/md';
import { NavLink, useNavigate } from 'react-router-dom';

const AdminSideBar = () => {
      const Navigate =useNavigate()
      const links = [
        {name:"Order",icon:<MdProductionQuantityLimits />,path:"order"},
        {name:"State",icon:<GiMatterStates />,path:"state"},
        {name:"User Control",icon:<FaUsersCog />,path:"users"},
      ]
  return (
    <div className="flex flex-col py-10 px-4 h-screen">
      <div className="flex flex-col gap-5 ">
        <NavLink
          to="."
          end
          className={({ isActive }) =>
            ` shadow shadow-blue-300 flex gap-3 items-center py-3 px-6 rounded active:scale-105   ${isActive ? "bg-linear-to-bl from-[#051131] to-[#0c1b44] border-l-4 border-l-purple-500" : ""}`
          }
        >
          <LuLayoutDashboard /> Dashboard
        </NavLink>
            {
              links.map((link,index)=>(
                <NavLink
                  key={index}
                  to={link.path}
                  className={({ isActive }) =>
                    ` shadow shadow-blue-300 flex gap-3 items-center py-3 px-6 rounded active:scale-105   ${isActive ? "bg-linear-to-bl from-[#051131] to-[#0c1b44] border-l-4 border-l-purple-500" : ""}`
                  }
                >
                  {link.icon} {link.name}
                </NavLink>
              ))
            }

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
  )
}

export default AdminSideBar

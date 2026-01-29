import React from 'react'
import UserSideBar from '../UserPage/UserComponent/UserSideBar'
import { Outlet } from 'react-router-dom'

const UserLayout = () => {
  return (
    <div className='w-full flex bg-[#030712] text-white h-screen'>
      <aside className='w-70 relative z-10 shadow shadow-blue-200 bg-linear-to-bl from-[#030712] to-[#081331]'>
        <UserSideBar/>
      </aside>
      <main className='grow bg-linear-to-r from-[#030712] to-[#081331]'>
        <Outlet/>
      </main>
    </div>
  )
}

export default UserLayout

import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import { Outlet } from 'react-router'

function UserLayout() {
  return (
    <div>
        <Navbar />
            <Outlet/>
        <Footer />
    </div>
  )
}

export default UserLayout
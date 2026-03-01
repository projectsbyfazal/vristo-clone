import React from 'react'
import { CiCalendar } from 'react-icons/ci'
import { FaRegEdit, FaRegBell } from "react-icons/fa"
import { FiLogOut, FiMessageCircle } from 'react-icons/fi'
import { IoMoonOutline } from 'react-icons/io5'
import { MdMailOutline } from 'react-icons/md'
import userImage from "../assets/images/user-image.png"
import flag from "../assets/images/en-flag.png"
import { LuSearch } from 'react-icons/lu'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
const TopNavbar = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    toast.success("Logout Successful!")
    setTimeout(() => {
      navigate("/sign-in")
    }, 800);
  }

  return (
    <div className="top-navbar">
      <div className='d-flex gap-2'>
        <div className='circle-icon'><CiCalendar /></div>
        <div className='circle-icon'><FaRegEdit /></div>
        <div className='circle-icon'><FiMessageCircle /></div>

        <div className="top-left position-relative">
          <input type="text" placeholder="Search..." />
          <LuSearch />
        </div>
      </div>

      <div className="top-right d-flex gap-2">
        <div className='circle-icon'><IoMoonOutline /></div>
        <div className='circle-icon'><img src={flag} alt="" /></div>
        <div className='circle-icon'><MdMailOutline /></div>
        <div className='circle-icon'><FaRegBell /></div>

        <div className='position-relative profile-logout-dropdown'>
          <div className="profile-circle"><img src={userImage} alt="" /></div>
          <div className="profile-dropdown">
            <div onClick={handleLogout}>
              <FiLogOut /> <span> Logout</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default TopNavbar
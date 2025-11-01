import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

const Header = () => {

  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/')
  }

  return (
    <div className='p-5 bg-emerald-700 flex justify-between'>
      <div onClick={handleLogoClick}>Logoo</div>
      <div className='flex gap-10'>
        <NavLink className={"active:text-red-600"} to="/">Home</NavLink>
        <NavLink className={"active:text-red-600"} to="/about">About</NavLink>
        <NavLink className={"active:text-red-600"} to="/blog">Blog</NavLink>
        <NavLink className={"active:text-red-600"} to="/news">News</NavLink>
      </div>
    </div>
  )
}

export default Header
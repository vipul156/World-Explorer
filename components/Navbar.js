"use client"

import React from 'react'
import { IoMoonOutline } from "react-icons/io5";
import { useTheme } from '../context/ThemeContext';

function Navbar() {
  const {currentTheme, toggleTheme} = useTheme();
  return (
    <div className={`flex justify-between p-3 md:px-10 ${currentTheme.element_bg}`}>
      <div className='font-bold text-xl'>Where is the world?</div>
      <div className='flex gap-2 hover:cursor-pointer items-center' onClick={toggleTheme}> <IoMoonOutline/> Dark Mode</div>
    </div>
  )
}

export default Navbar

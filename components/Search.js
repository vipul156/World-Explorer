"use client"

import React from 'react'
import { useTheme } from '../context/ThemeContext';
import { IoMdSearch } from "react-icons/io";
import { useCountry } from '../context/CountryContext';

function Search() {
  const {currentTheme} = useTheme();
  const {searchCountry} = useCountry();
  return (
    <div className={`${currentTheme.input_bg} flex items-center gap-3 px-5 py-3 rounded-sm my-2`}>
      <IoMdSearch size={22}/><input onChange={(e)=>searchCountry(e.target.value)} type="text" className={`${currentTheme.p_color} focus:outline-none w-[100%] lg:w-[400px] md:w-[30vw]`} placeholder="Search for a country..."/>
    </div>
  )
}

export default Search

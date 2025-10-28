"use client";
import React, { useState } from 'react';
import { FaFilter } from "react-icons/fa";
import { useTheme } from '../context/ThemeContext';
import { useCountry } from '../context/CountryContext';

function Filter() {
  const [isOpen, setIsOpen] = useState(false);
  const {currentTheme} = useTheme();
  const {setContinent} = useCountry();
  const Contients = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  return (
    <div>
      <div onClick={()=>{setIsOpen(!isOpen)}} className={`${currentTheme.element_bg} py-3 px-5 w-[53%] sm:min-w-[200px] relative rounded-xs flex justify-between items-center hover:cursor-pointer`}>
      Filter by Region<FaFilter/>
      </div>
      {isOpen &&
      <div onClick={()=>{setIsOpen(!isOpen)}} className={`mt-1 ${currentTheme.element_bg} px-5 py-3 absolute w-[50%] sm:max-w-[200px] rounded-sm`}>
        {Contients.map ((contient, i) => (
          <div onClick={()=>setContinent(contient)} key={i} className="py-0.5 hover:font-bold hover:cursor-pointer">{contient}</div>
        ))}
      </div>}
    </div>
  )
}

export default Filter

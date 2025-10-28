"use client"

import React from 'react'
import Image from 'next/image';
import { useTheme } from '../context/ThemeContext';

function Cards({item}) {
  const {currentTheme} = useTheme();
  const formatPopulation = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  return (
    <div className={`${currentTheme.element_bg} hover:cursor-pointer`}>
      <Image src={item.flag} alt={item.name} width={400} height={200} className='w-full h-48 object-cover'/>
        <div className='p-5 pb-10'>
            <h2 className='font-bold text-lg mb-2'>{item.name}</h2>
            <p><span className='font-semibold'>Population:</span> {formatPopulation(item.population)}</p>
            <p><span className='font-semibold'>Region:</span> {item.region}</p>
            <p><span className='font-semibold'>Capital:</span> {item.capital}</p>
        </div>
    </div>
  )
}

export default Cards

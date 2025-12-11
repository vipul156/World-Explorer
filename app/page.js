"use client"

import Link from "next/link";
import Navbar from "../components/Navbar";
import Search from "../components/Search";
import Filter from "../components/Filter";
import Cards from "../components/Cards";
import { useTheme } from "../context/ThemeContext";
import { useCountry } from "../context/CountryContext";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const { currentTheme } = useTheme();
  const { selectCountry, countries } = useCountry();
  const [i, setI] = useState(8);
  const observerRef = useRef();
  const showCountries = countries.slice(0, i);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && i < countries.length) {
          setI(prev => Math.min(prev + 8, countries.length));
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '100px' // Start loading 100px before the sentinel comes into view
      }
    );

    const currentObserver = observerRef.current;
    if (currentObserver) {
      observer.observe(currentObserver);
    }

    return () => {
      if (currentObserver) {
        observer.unobserve(currentObserver);
      }
    };
  }, [i, countries.length]);

  const formatName = (name) => {
    return name.replace(/\s+/g, '-').toLowerCase();
  };

  return (
    <div className={`${currentTheme.background} ${currentTheme.color} min-h-[100vh]`}>
      <Navbar />
      <div className="container max-w-[1440px] mx-auto p-3 md:px-10">
        <div className="sm:flex justify-between py-10 items-center">
          <Search />
          <Filter />
        </div>
        <div className="grid grid-cols-1 min-[500px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {showCountries.map((item, index) => (
            <Link 
              onClick={() => selectCountry(item)} 
              key={item.name || index} 
              href={`/country/${formatName(item.name)}`}
            >
              <Cards item={item} />
            </Link>
          ))}
        </div>
        
        {/* Sentinel element for Intersection Observer */}
        {i < countries.length && (
          <div 
            ref={observerRef} 
            className="flex justify-center items-center py-8"
          >
            <div className="text-gray-500">Loading more countries...</div>
          </div>
        )}
        
        {i >= countries.length && countries.length > 12 && (
          <div className="text-center py-8 text-gray-500">
            All countries loaded
          </div>
        )}
      </div>
    </div>
  );
}
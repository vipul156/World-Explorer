"use client"

import Link from "next/link";
import Navbar from "../components/Navbar";
import Search from "../components/Search";
import Filter from "../components/Filter";
import Cards from "../components/Cards";
import { useTheme } from "../context/ThemeContext";
import { useCountry} from "../context/CountryContext";

export default function Home() {
  const {currentTheme} = useTheme();
  const {selectCountry, countries} = useCountry();
  const formatName = (name) =>{
    return name.replace(/\s+/g, '-').toLowerCase();
  }
  return (
    <>
    <div className={`${currentTheme.background} ${currentTheme.color} min-h-[100vh]`}>
    <Navbar />
    <div className="container max-w-[1440px] mx-auto p-3 md:px-10">
    <div className="sm:flex justify-between py-10 items-center">
    <Search />
    <Filter />
    </div>
    <div className="grid grid-cols-1 min-[500px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {countries.map((item, i) => (
    // The key is essential for React to efficiently update the list
    <Link onClick={()=>selectCountry(item)} key={i} href={`/country/${formatName(item.name)}`} ><Cards item={item}/> </Link>
  ))}
        </div>
    </div>
    </div>
    </>

  );
}

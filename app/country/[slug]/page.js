"use client";
import Navbar from '@/components/Navbar';
import { useTheme } from '@/context/ThemeContext';
import { useCountry} from '@/context/CountryContext';
import { FaArrowLeftLong } from "react-icons/fa6";
import Link from 'next/link';
import countries from '@/assets/data.json';


export default function MyComponent() {
    const {currentTheme} = useTheme();
    const {selectedCountry, countryCodes, selectCountry} = useCountry();
    const data = selectedCountry

    const handleClick = (name) => {
        countries.map((country) => {
            if(country.name === name){
                selectCountry(country);
            }})
    }

    return(
        <div className={`${currentTheme.background} ${currentTheme.color} min-h-[100vh]`}>
        <Navbar/>
        <div className="container max-w-[1440px] mx-auto p-3 px-5 md:px-10">
          <div className="flex justify-between py-10 items-center">
            <Link href={'/'}>
            <div className={`${currentTheme.input_bg} flex items-center gap-3 px-6 py-2 rounded-sm my-2`}>
                <FaArrowLeftLong size={25}/><button>Back</button>
                </div>
                </Link>
            </div>
            <div className='flex justify-center items-center gap-y-20 gap-x-30 flex-wrap'>
                <div>
                    <img src={data.flags.svg} alt={data.name} width={500} height={300}/>
                </div>
                <div className='flex flex-col w-[500px]'>
                    <h1 className="text-2xl font-bold mb-4">{data.name}</h1>
                    <div className="flex-wrap flex gap-2 mb-8 justify-between">
                    <div className='flex flex-col gap-2'>
                    <p><strong>Native Name:</strong> {data.nativeName}</p>
                    <p><strong>Population:</strong> {data.population}</p>
                    <p><strong>Region:</strong> {data.region}</p>   
                    <p><strong>Sub Region:</strong> {data.subregion}</p>
                    <p><strong>Capital:</strong> {data.capital}</p>
                    </div>
                    <div className='flex flex-col gap-2'>
                    <p><strong>Top Level Domain:</strong> {data.topLevelDomain.join(', ')}</p>
                    <p><strong>Currencies:</strong> {data.currencies.map(currency => currency.name).join(', ')}</p>
                    <p><strong>Languages:</strong> {data.languages.map(language => language.name).join(', ')}</p>
                    </div>
                    </div>
                <div className='flex gap-3 items-center flex-wrap'>
                    <h2 className='font-bold'>Border Countries:</h2>
                    <div className='flex gap-3 flex-wrap hover:cursor-pointer'>
                    {data.borders ? data.borders.map((border, index) => (
                        <span onClick={()=>{handleClick(countryCodes[border])}} key={index} className={`${currentTheme.input_bg} px-3 py-1 rounded-sm`}>{countryCodes[border]}</span>
                    )) : <span>No Border Countries</span>}
                    </div>
                </div>
            </div>
        </div>
        </div>
        </div>
    )
}
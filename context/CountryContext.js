"use client"

import React, { createContext, useState, useContext } from 'react';
import data from '../assets/data.json'; 

const CountryContext = createContext();

export const CountryProvider = ({ children }) => {
const [selectedCountry, setSelectedCountry] = useState([]);
const [countries, setCountries] = useState(data);

const selectCountry = (country) => {
    setSelectedCountry(country);
  }

const countryCodes = data.reduce((acc, country) => {
    acc[country.alpha3Code] = country.name;
    return acc;
  }, {});
 

const searchCountry = (name) => {
    const filteredCountries = data.filter((country) => 
      country.name.toLowerCase().startsWith(name.toLowerCase())
    );
    setCountries(filteredCountries);
  }

const setContinent = (contient) => { 
    const filteredCountries = data.filter((country) => country.region === contient);
    console.log(filteredCountries);
    setCountries(filteredCountries);
  }
  
 return (
    <CountryContext.Provider value={{ selectCountry, selectedCountry, countries, setContinent, searchCountry, countryCodes}}>
      {children}
    </CountryContext.Provider>
  );
};

export const useCountry = () => useContext(CountryContext);
"use client"

import React, { createContext, useState, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {

  const [theme, setTheme] = useState('light'); // 'light' or 'dark'

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const currentTheme = {
    background: theme === 'light' ? 'bg-gray-50' : 'bg-[#242c35]',
    color: theme === 'light' ? 'text-gray-950' : 'text-white',
    element_bg: theme === 'light' ? 'bg-white' : 'bg-[#2f3742]',
    input_bg: theme === 'light' ? 'bg-white' : 'bg-[#2f3742]',
    p_color: theme === 'light' ? 'placeholder-gray-700' : 'placeholder-gray-300',
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
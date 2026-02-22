
import React from 'react'
import { useState } from 'react'
import { ThemeContext } from './context/ThemeContext'
import { useContext } from 'react'

const ThemeButton = () => {
    const {toggleTheme}= useContext(ThemeContext)

  return (
    <div>
      <h1> ThemeButton component</h1>
      <button style={{padding: "10px 20px",
        margin: "20px",
        backgroundColor:"grey",
        fontSize: "18px",
        cursor: "pointer",
        borderRadius: "8px",}} type="button"onClick={toggleTheme}>Themebutton</button> 


    </div>
  )
}

export default ThemeButton
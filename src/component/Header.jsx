
import React from 'react'
import { useContext } from 'react'
import Themeprovider, { ThemeContext } from './context/ThemeContext'

const Header = () => {


    const {theme,} = useContext(ThemeContext)
    const styles={backgroundColor:theme === "light" ? "grey":"black",
       color:theme === "light" ? "black" :"white",
       padding:'15px',
       textAlign:'center'
    };
  return (
    <div>
       <h1> Header component</h1> 
       <h2 style={styles}>current theme:{theme}</h2>
        </div>
  )
}

export default Header
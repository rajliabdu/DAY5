
import { createContext,useState,Children } from "react";

//  Create context
 export const ThemeContext =createContext()
 const Themeprovider =({children})=>{
 //  Store a theme state
    const [theme, setTheme]=useState("light")
      //  Toggle function
    const toggleTheme =()=>{
   setTheme((prev) => (prev === 'light' ? "dark"
:"light" ))   }
  return(
<ThemeContext.Provider value ={{theme,toggleTheme}}>
{children}
</ThemeContext.Provider>






  )
 }
export default Themeprovider
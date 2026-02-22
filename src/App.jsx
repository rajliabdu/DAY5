import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Parent from "./component/Parent"
import Grandchild from './component/Grandchild'
import Forms from './component/Forms'
import Themeprovider from './component/context/ThemeContext'
import Header from './component/Header'
import Content from './component/Content'
import ThemeButton from './component/ThemeButton'
function App() {
  const [count, setCount] = useState(0)

  return (
    < >
        {/* <Parent/>
         <Grandchild/> 
          <Forms/> */}
           <Themeprovider
           />
            <Header/>
             <Content/>
            <ThemeButton 
            />

    </>
   
    
  )
}

export default App

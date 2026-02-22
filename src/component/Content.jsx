

import React from 'react'
import { useState } from 'react'
import { ThemeContext } from './context/ThemeContext'
import { useContext } from 'react'

const Content = () => {

    const {theme} =useContext(ThemeContext)
  return (
    <div>
        <h1>Content component</h1>
        <p style={{color:theme=== "light" ?"black":"white",padding:"15px",fontSize:"28px",backgroundColor:theme==="light" ? "grey":"black"}}>content access data using usecontect hooks

        </p>
        </div>
  )
}

export default Content
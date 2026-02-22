import React, { useState } from 'react'

const Forms = () => {

    const handleClick =(name)=>{
       alert(name +'you button clicked') 


    }
    const handleChange = (event)=>{
console.log(event.target.value)
  const [ value , setValue] = useState("")
    }
  return (
    <div>
        
        <input type="text"  value=" " placeholder='enter name' onChange={(e)=>handleChange(e)}/>
       <button type='submit'>submit</button>
       <h1> Forms</h1>
       <button onClick={handleClick}>click me</button>
        <button onClick={handleClick}>click me</button>
        <button onClick={handleClick}>click me</button>


        </div>
  )
}

export default Forms
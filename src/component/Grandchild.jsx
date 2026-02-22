import React, { useContext } from 'react'
import { UserContext } from './context/UserContext'

const Grandchild = () => {
  const {user,setUser} = useContext(UserContext)
  return (
    <div>
      <h1>grandchild</h1>
    <h1>my name is{user}</h1>
    </div>
  );
}

export default Grandchild


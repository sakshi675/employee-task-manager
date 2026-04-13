import React, { createContext, useEffect } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/LocalStorage';
 export const Authcontext=createContext();

function AuthProvider({children}) {

 const {employees,admin}=getLocalStorage();
 
//  useEffect(()=>{
//   setLocalStorage();
//  })

  return (
    <Authcontext.Provider value={employees}>
      <div>{children}</div>
    </Authcontext.Provider>
    
  )
}

export default AuthProvider
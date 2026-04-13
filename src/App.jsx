import React, { useContext, useEffect, useState } from 'react'
import Login from './Component/Auth/Login'
import EmployeeDashboard from './Component/Dashboard/EmployeeDashboard'
import AdminDashboard from './Component/Dashboard/AdminDashboard'
import { setLocalStorage } from './utils/LocalStorage'
import { getLocalStorage } from './utils/LocalStorage'
import { Authcontext } from './Context/AuthProvider'
function App() {
  const [User,setUser]=useState("");
const employees=useContext(Authcontext);


const [LogInUserData,setLogInUserData]=useState({});

useEffect(()=>{
 
     if(employees){
      const LogInUser=localStorage.getItem('LogInUser')
      if(LogInUser){
        const useData=JSON.parse(LogInUser)
        console.log(useData);
      setUser(useData.role);
        setLogInUserData(useData.currUserData); 
      
      }
     }
},[employees])


 
const  HandleLogin= async (email,password)=>{
  
   if(email=="admin@me.com"&&password==123){
    setUser('admin')
    localStorage.setItem("LogInUser",JSON.stringify({role:"admin",currUserData:"LogInUser"}));
       console.log("This is admin")
  }
 else if(employees?.find((e)=>(email==e.email&&password==e.password))){
   const employee=(employees.find((e)=>(email==e.email&&password==e.password)))
     setLogInUserData(employee);
   setUser('User');
  localStorage.setItem("LogInUser",JSON.stringify({role:"User",currUserData:employee}));
   console.log("This is User")
    }
    else{
    alert("Wrong Credential")
    setUser('');
  }
}



  return (
   <>
   {!User?<Login HandleLogin={HandleLogin} />:''}
   {User=='admin'?<AdminDashboard/>:(User=='User'?<EmployeeDashboard  data={LogInUserData}/>:null)}
   </>
   
   
    
    
  
 
 
  )
}

export default App
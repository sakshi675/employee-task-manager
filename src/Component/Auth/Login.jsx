import React, { useState } from 'react'

function Login({HandleLogin}) {
    const [email,setemail]=useState('');;
    const [password,setpassword]=useState('');

  const submitHandler=(e)=>{
    e.preventDefault();
    HandleLogin(email,password);
    setemail('');
    setpassword('');
  }
 


  return (
    <div className='h-screen w-full flex justify-center items-center bg-[#1c1c1c]'>
        <div className='p-8 h-[55%] w-[30%]  border-2 rounded-3xl border-emerald-500 text-white'><h1 
        className='text-4xl text-emerald-500 text-center font-bold underline'>Login</h1>
        
        <div>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }} className='flex flex-col items-start p-5 mt-2  ' action="">
                <h1 className='text-2xl font-semibold text-emerald-500 '>Email</h1>
                <input onChange={(e)=>{
     
                    setemail(e.target.value);
                }} value={email} className='text-gray-300 outline-none w-full rounded-2xl mt-2 px-2 py-2 border border-emerald-500' type="email" placeholder='Email' />
                <h1 className=' mt-4 text-2xl font-semibold text-emerald-500 '>Password</h1>
                <input onChange={(e)=>{
                  
                    setpassword(e.target.value);
                }} value={password} className='text-gray-300 outline-none w-full rounded-2xl mt-2 px-2 py-2 border border-emerald-500' type="password" placeholder='Password' />
                <button  className='active:scale-95 mt-6 w-full py-2 rounded-2xl text-black bg-emerald-500 text-2xl font-semibold'>Login</button>
            </form>
            
        </div>
        
        
        
        </div>
    </div>
  )
}

export default Login
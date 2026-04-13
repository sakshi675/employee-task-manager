import React, { useEffect } from 'react'

function Head({data}) {

  const handlelogout=()=>{
       localStorage.setItem('LogInUser','');
       window.location.reload();
  }
 
  return (
    <div className='flex items-end justify-between '>
        <h1 className='text-2xl font-bold text-white'>Hello <br/><span className='text-3xl font-bold'>{data}👋</span></h1>
    
    <button onClick={handlelogout} className='px-4 py-2 rounded-2xl text-black active:scale-95 bg-emerald-500 '>Logout</button>
    
    </div>
    
  )
}

export default Head
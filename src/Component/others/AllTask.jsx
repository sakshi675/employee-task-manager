import React, { useContext } from 'react'
import { Authcontext } from '../../Context/AuthProvider';

function AllTask() {

   const employees=useContext(Authcontext);
   

  return (
    <div className='h-full w-full bg-[#1c1c1c] p-2 mt-5 flex flex-col  scrollbar-hide'>
        <div className='w-full p-2 px-10 bg-emerald-500 rounded mt-3 text-lg font-semibold flex justify-between items-center'>
            <h1>Employee Name</h1>
            <h1>New Task</h1>
             <h1>Active Task</h1>
            <h1>Completed</h1>
            <h1>Failed</h1>
        </div>

{employees.map((e,idx)=>{
   return  <div key={idx} className='w-full px-10 p-2 border border-emerald-500 rounded mt-3 text-lg font-semibold flex justify-between items-center'>
            <h1>{e.name}</h1>
            <h1 className='text-blue-400'>{e.taskCount.newTask}</h1>
            <h1 className=' text-yellow-500'>{e.taskCount.active}</h1>
            <h1 className='text-emerald-500'>{e.taskCount.completed}</h1>
            <h1 className='text-red-500'>{e.taskCount.failed}</h1>
        </div>

})}




    </div>
  )
}

export default AllTask
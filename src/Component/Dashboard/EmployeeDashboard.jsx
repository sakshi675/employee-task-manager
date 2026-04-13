import React from 'react'
import Head from '../others/Head'
import NewTask from '../Tasklist/NewTask';
import CompleteTask from '../Tasklist/CompleteTask';
import AcceptTask from '../Tasklist/AcceptTask';
import FailedTask from '../Tasklist/FailedTask';


function EmployeeDashboard({data}) {
 const employees= JSON.parse(localStorage.getItem('employees'))
 const emp=(employees.find((e)=>e.name===data.name));


  return (
    <div className='p-10 h-screen w-full bg-[#1c1c1c] text-white'>
    <Head data={emp.name}/>

    <div className='flex items-center justify-between gap-3 h-[25%] w-full mt-8'>
        <div className=' flex justify-center items-center h-full w-[350px] rounded-2xl  bg-blue-500'><h1 className='text-3xl font-bold text-center'>{emp.taskCount.newTask}<br />New Task  </h1></div>
        <div className=' flex justify-center items-center h-full w-[350px] rounded-2xl bg-emerald-500'><h1 className='text-3xl font-bold text-center'>{emp.taskCount.completed} <br />Completed Tasks</h1></div>
        <div className=' flex justify-center items-center h-full w-[350px] rounded-2xl bg-amber-300 '><h1 className='text-3xl font-bold text-center'>{emp.taskCount.active} <br /> Active Tasks</h1></div>
        <div className=' flex justify-center items-center h-full w-[350px] rounded-2xl  bg-amber-600 '><h1 className='text-3xl font-bold text-center'>{emp.taskCount.failed} <br />Failed Tasks </h1> </div>
    </div>
    <div className=' flex overflow-x-auto scrollbar-hide gap-5 justify-baseline items-center mt-8 h-[50%]   '>
      

{emp.tasks.map((e,idx)=>{
    if(e.active){
   return <AcceptTask data={e} key={idx} id={e.id} />
  }
  if(e.newTask){
   return <NewTask data={e} key={idx} id={e.id} />
  }
  if(e.failed){
    return <FailedTask data={e} key={idx} id={e.id} />
  }
  if(e.completed){
    return <CompleteTask data={e} key={idx} id={e.id}/>
  }
})}
    
    </div>
    
    
    </div>
  )
}

export default EmployeeDashboard
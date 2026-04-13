import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';

function CreateTask() {
const [title,settasktitle]=useState('');
const [date,setdate]=useState('');
const [asignto,setasignto]=useState('');
const [category,setcategory]=useState('');
const [description,setdescription]=useState('');
const [details,setdetails]=useState('');



const [newTask,setnewTask]=useState({});

    const handlesubmit=(e)=>{
      e.preventDefault();
       const taskObj={id:uuidv4(),title,date,category,description,details,active:false,newTask:true,completed:false,failed: false}
      const data=JSON.parse(localStorage.getItem("employees"));
      data.forEach((e) => {
        if(asignto==e.name){
       e.tasks.push(taskObj);
       e.taskCount.newTask=e.taskCount.newTask+1;
       // reload (for now)
  window.location.reload();
       
      
  }
 
      });

       localStorage.setItem('employees',JSON.stringify(data));
  

      
        
      settasktitle('')
      setdate('')
      setasignto('')
      setcategory('')
      setdescription('')
      setdetails('')

        
       
    }


  return (
 <div>
    
        <div className=' mt-5 p-5 h-[40%] w-full border bg-[#1c1c1c]'>

           <form onSubmit={(e)=>{handlesubmit(e)}} className='flex h-full gap-2 justify-center items-center' action="">
            <div className='w-1/2 h-full '>
        <h1 className='text-sm mt-2 '>Task Title</h1>
        <input onChange={(e)=>{settasktitle(e.target.value)}} value={title} className='text-gray-300 w-[70%]  mt-2 px-2 py-2 border border-white' type="text" placeholder='Task Title' />
         
             <h1 className='text-sm mt-3 '>Date</h1>
        <input onChange={(e)=>{setdate(e.target.value)}} value={date} className='text-gray-300 w-[70%]  mt-2 px-2 py-2 border border-white' type="date" placeholder='dd/mm/yyyy' />

            <h1 className='text-sm mt-3  '>Asign to</h1>
        <input onChange={(e)=>{setasignto(e.target.value)}} value={asignto} className='text-gray-300 w-[70%]  mt-2 px-2 py-2 border border-white' type="text" placeholder='Asign to' />

            <h1 className='text-sm mt-3 '>Category</h1>
        <input onChange={(e)=>{setcategory(e.target.value)}} value={category} className='text-gray-300 w-[70%]  mt-2 px-2 py-2 border border-white' type="text" placeholder='design,dev,etc' />
         
         
         
         
            </div>
            <div className='w-1/2 h-full  '>

     <h1 className='text-sm mt-2 '>Description</h1>
     <textarea onChange={(e)=>{setdescription(e.target.value)}} value={description} className='text-gray-300 w-full h-10 text-sm rounded outline-none  mt-2 px-2 py-2 border border-white' type="text"  />
        <h1 className='text-sm mt-2 '>Details</h1>
         <textarea onChange={(e)=>{setdetails(e.target.value)}} value={details} className='text-gray-300 w-full h-33 mt-4 text-sm rounded outline-none  mt-2 px-2 py-2 border border-white' type="text"  />
         <button onClick={handlesubmit}  className='active:scale-95 mt-6 w-full py-2 text-white bg-emerald-500 text-2xl font-semibold'>Create Task</button> 

            </div>
           </form>


        </div>
 </div>   
  )
}

export default CreateTask
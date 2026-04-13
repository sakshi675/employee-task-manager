import React from 'react';

function NewTask({ data, id }) {

  const handleaccept=()=>{
   const employees= JSON.parse(localStorage.getItem('employees'))
   const user= JSON.parse(localStorage.getItem('LogInUser'))
   
   const emp=(employees.find((e)=>(e.name===user.currUserData.name)))
   const task=(emp.tasks.find((e)=>(e.id===id)))

   emp.taskCount.active++;
   emp.taskCount.newTask--;
   
   task.active=true;
   task.newTask=false;

   localStorage.setItem('employees',JSON.stringify(employees));
   window.location.reload();
 }

  return (
    <div className="flex flex-col justify-between flex-shrink-0 w-[25%] min-h-[300px] p-6 rounded-3xl bg-green-500 shadow-xl">

      {/* Top */}
      <div>
        <div className="flex justify-between items-center">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-500 text-white">
            {data.title}
          </span>
          <span className="text-xs text-gray-100">{data.date}</span>
        </div>

        <h2 className="text-lg font-bold mt-5">
          {data.description}
        </h2>

        <p className="mt-3 text-sm text-gray-100">
          {data.details}
        </p>
      </div>

      {/* Bottom Button (aligned with others) */}
      <button 
        onClick={handleaccept} 
        className="w-full py-2 rounded-xl bg-blue-500 text-white font-semibold active:scale-95 mt-6"
      >
        Accept Task
      </button>

    </div>
  )
}

export default NewTask;
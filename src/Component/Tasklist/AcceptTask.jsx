import React from 'react';

function AcceptTask({ data, id }) {

  const handleaccept=()=>{
   const employees= JSON.parse(localStorage.getItem('employees'))
   const user= JSON.parse(localStorage.getItem('LogInUser'))
   
   const emp=(employees.find((e)=>(e.name===user.currUserData.name)))
   const task=(emp.tasks.find((e)=>(e.id===id)))

   emp.taskCount.completed++;
   emp.taskCount.active--;
   
   task.completed=true;
   task.active=false;

   localStorage.setItem('employees',JSON.stringify(employees));
   window.location.reload();
 }

  const handlefail=()=>{
   const employees= JSON.parse(localStorage.getItem('employees'))
   const user= JSON.parse(localStorage.getItem('LogInUser'))
   
   const emp=(employees.find((e)=>(e.name===user.currUserData.name)))
   const task=(emp.tasks.find((e)=>(e.id===id)))

   emp.taskCount.failed++;
   emp.taskCount.active--;
   
   task.failed=true;
   task.active=false;

   localStorage.setItem('employees',JSON.stringify(employees));
   window.location.reload();
 }

  return (
    <div className="flex flex-col justify-between flex-shrink-0 w-[25%] min-h-[300px] p-6 rounded-3xl 
    bg-gradient-to-br from-yellow-500 to-yellow-700 shadow-xl">

      {/* Top Content */}
      <div>
        {/* Header */}
        <div className="flex justify-between items-center">
          <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-500">
            {data.title}
          </span>
          <span className="text-xs text-gray-100">{data.date}</span>
        </div>

        {/* Description */}
        <h2 className="text-xl font-bold mt-5 leading-snug">
          {data.description}
        </h2>

        {/* Details */}
        <p className="mt-3 text-sm text-gray-100 leading-relaxed">
          {data.details}
        </p>
      </div>

      {/* Bottom Buttons */}
      <div className="flex gap-3">
        <button 
          onClick={handleaccept} 
          className="flex-1 py-2 rounded-xl bg-green-500 text-white font-semibold shadow-md active:scale-95"
        >
           Complete
        </button>

        <button 
          onClick={handlefail} 
          className="flex-1 py-2 rounded-xl bg-red-500 text-white font-semibold shadow-md active:scale-95"
        >
          Failed
        </button>
      </div>

    </div>
  )
}

export default AcceptTask;
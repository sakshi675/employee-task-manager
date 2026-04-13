import React from 'react'
import Head from '../others/Head'
import CreateTask from '../others/CreateTask'
import AllTask from '../others/AllTask'

function AdminDashboard() {
  return (
    <div className='p-10 max-h-min  w-full bg-black text-white '>
        <Head data={"Admin"}/>
       <CreateTask/>
       <AllTask/>
    </div>
  )
}

export default AdminDashboard
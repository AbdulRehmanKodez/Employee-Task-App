import React from 'react'
import Head from '../others/Head'
import Tasklistnumbers from '../others/Tasklistnumbers'
import Task from '../Tasklist/Task'


const EmployeeDashboard = () => {
  return (
    <div className='h-screen w-full overflow-x-hidden '>
        <Head/>
        <Tasklistnumbers/>
        <Task/>
    </div>
  )
}

export default EmployeeDashboard
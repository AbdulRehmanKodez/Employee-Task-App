import React from 'react'

const Tasklistnumbers = () => {
  return (
    <div className=' h-[350px] w-full p-[60px] flex gap-x-[10px] '>
        <div className='h-[200px] w-[400px] rounded-3xl bg-red-600 font-meow text-white pl-[20px] '> 
           <h1 className='text-[100px] size-fit  '>0</h1>
           <h1 className='pl-2 text-[30px] leading-[0px]'>New Task</h1>
        </div>
         
         <div className='h-[200px] w-[400px] rounded-3xl bg-blue-600 text-white pl-[20px] '> 
           <h1 className='text-[100px] size-fit  '>0</h1>
           <h1 className='p text-[30px] leading-[0px]'>Accepted </h1>
        </div>
        
         <div className='h-[200px] w-[400px] rounded-3xl bg-green-600 text-white pl-[20px] '> 
           <h1 className='text-[100px] size-fit  '>0</h1>
           <h1 className='text-[30px] leading-[0px]'>Completed</h1>
        </div>

        <div className='h-[200px] w-[400px] rounded-3xl bg-yellow-600 text-white pl-[20px] '> 
           <h1 className='text-[100px] size-fit  '>0</h1>
           <h1 className='text-[30px] leading-[0px]'>Faild</h1>
        </div>
    </div>
  )
}

export default Tasklistnumbers
import React from 'react'

const CreateTask = () => {
  return (
     <div className=' h-[400px] w-[95vw] ml-8 rounded-2xl bg-[#373d35] text-white flex'>
            <div className='w-[49vw] h-full ' >
              <form className='ml-[40px] flex  flex-col pt-[30px] gap-[20px]' action="">
                <div>

                <h1 className='text-[20px]' >Task Title</h1>
                <input className='outline-none border-2 py-[5px] w-[500px] pl-2 rounded-[5px] ' type="text" placeholder='Make a ui desigen' />
                </div>

                <div>

                <h1  className='text-[20px]'>Date</h1>
                <input className='outline-none border-2 py-[5px] w-[500px] pl-2 rounded-[5px] ' type="text" placeholder='dd/mm/yy' />
                </div>

                <div>

                <h1 className='text-[20px]'>Asigen to</h1>
                <input className='outline-none border-2 py-[5px] w-[500px] pl-2 rounded-[5px] ' type="text" placeholder='employe name' />
                </div>

                <div>

                <h1 className='text-[20px]'>Catagory</h1>
                <input className=' outline-none border-2 py-[5px] w-[500px] pl-2 rounded-[5px] ' type="text" placeholder='desigen' />
                </div>
              </form>
            </div>

            <div className='flex flex-col pt-[30px] ml-[70px]'>
                <h1 className='text-[20px] pb-1 '>Discription</h1>
                <textarea className='h-[230px] w-[600px] border-2 outline-none pl-1' name="" id=""></textarea>
                <button className='w-[600px] bg-green-500 mt-3 py-3 rounded-[3px] cursor-pointer'>Create Task</button>
            </div>
        </div>
  )
}

export default CreateTask
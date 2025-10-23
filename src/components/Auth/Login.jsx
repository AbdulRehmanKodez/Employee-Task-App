import React, { useState } from 'react'

const Login = () => {
  const handler =(e)=>{
     e.preventDefault()
     console.log(email)
     console.log(password)
      
     setEmail('')
     setPassword('')
  }
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  return (
    <div className=' bg-[url("/things/meoo.jpg")] bg-cover bg-center h-screen w-screen flex items-center justify-center'>
        <div className=' h-[650px] w-[550px] rounded-4xl bg-600 backdrop-blur-[20px] flex flex-col  items-center justify-center'>
          
            <form onSubmit={(e)=>{
                  handler(e)
                }} className='flex flex-col  text-white items-center justify-center gap-10' action="">
              <h1 className='text-[100px] font-meow'>LOGIN</h1>
                <input value={email} onChange={(e)=>{
                  
                  setEmail(e.target.value)
                }} className='border-2 border-[#bdd942] w-[300px] placeholder:text-[#bdd942] h-[50px] rounded-full pl-3' required type="email" placeholder='Enter Email' />
                <input value={password} onChange={(e)=>{
                  
                  setPassword(e.target.value)
                }}  className='border-2 border-[#bdd942] w-[300px] placeholder:text-[#bdd942] h-[50px] rounded-full pl-3' required type="password" placeholder='Enter Password' />
                <button   className='border-2 border-[#bdd942] w-[300px] placeholder:text-[#bdd942] h-[50px] rounded-full pl-3' type='submit'> Login</button>

            </form>
        </div>
    </div>
  )
}

export default Login
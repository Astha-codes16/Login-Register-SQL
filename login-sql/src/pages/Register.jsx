import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
    const [values,setValues]=useState(
        {
            username:'',
            email:'',
            password:''
        }
    )
  return (
    <div className='flex items-center justify-center h-screen'>
      <div className='w-full max-w-sm p-6 max-md:m-6 border border-primary/30 shadow-xl shadow-primary/15 rounded-lg'>
        <div className='flex flex-col items-center justify-center'>
<div className='w-full py-6 text-center'>
    <h1 className='text-3xl font-bold'>Register</h1>
    <p className='font-light my-2'>Enter your credentials</p>
</div>
<form  className='mt-6 w-full sm:max-w-md text-gray-600'>
  <div className='flex flex-col'>
    <label>Username</label>
    <input  type='text' required placeholder='Enter Your Username' className='border-b-2 border-gray-300 p-2 outline-none mb-6'></input>
  </div>
  <div className='flex flex-col'>
    <label>Email</label>
    <input  type='email' required placeholder='Your Email Id' className='border-b-2 border-gray-300 p-2 outline-none mb-6'></input>
  </div>
  <div className='flex flex-col'>
    <label>Password</label>
    <input  type='password' required placeholder='Your Password' className='border-b-2 border-gray-300 p-2 outline-none mb-6'></input>
  </div>
  <div className="flex justify-center flex-col">
  <button className=" w-full flex justify-center items-center gap-2 rounded text-sm bg-primary text-white px-10 py-2 mt-5 cursor-pointer hover:bg-primary/90 transition-all">
    Register 
  </button>
  <p className='text-sm text-center mt-2 '>Already have account?</p>
  <Link to='/login' className='text-sm text-center text-primary'>Login</Link>
</div>

</form>
        </div>
      </div>
    </div>
  )
}

export default Register
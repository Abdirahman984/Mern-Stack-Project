import RegisterForm from '@/components/Auth/RegisterForm'
import React from 'react'

const Register = () => {
  return (
    <div className='bg-background min-h-screen w-full flex flex-col justify-center items-center px-4 py-2'>
      <div className='w-full z-10 max-w-md px-4 flex flex-col justify-center '>
        <div className='text-center'>
          <h2 className='font-bold text-foreground'>join us today</h2>
          {/* <p className='text-sm'>create an account</p> */}
        </div>
        <RegisterForm />
      </div>
    </div>
  )
}

export default Register
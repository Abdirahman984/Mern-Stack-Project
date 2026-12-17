import Register from "@/components/Authentication/Register"

const RegisterPage = () => {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-secondary shadow-md'>

      <div className='absolute inset-0 bg-linear-to-br from-secondary to-secondary opacity-1' />
      <div className='z-10 w-full max-w-md px-2'>
        <div className='mb-2 text-center'>
          <h1 className='text-xl font-bold text-foreground'>Join us today</h1>
          <p>Create an account in just a few steps</p>
        </div>

        {/* Registration Form */}
        <Register/>
      </div>
    </div>
  )
}

export default RegisterPage
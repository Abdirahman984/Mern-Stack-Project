import LogingForm from '@/components/Auth/LoginForm'

const Login = () => {
  return (
    <div className='bg-background min-h-screen w-full flex flex-col justify-center items-center space-4'>
        <div className='w-full z-10 max-w-md px-4 flex flex-col justify-center '>
        <div className='text-center p-2 capitalize'>
            <h2 className=' font-bold text-foreground '>welcome back</h2>
            <p className='text-sm'>glade to see you here</p>
          </div>
          <LogingForm />
        </div>
    </div>
  )
}

export default Login
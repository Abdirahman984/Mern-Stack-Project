import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import React, { useState } from 'react'
import { Button } from '../ui/button'
// import { useFormState } from 'react-dom'
import { LoaderCircle } from 'lucide-react'
import { useNavigate } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import api from '@/lib/ApiClient/ApiUrl'
import extractErrorFromMesage from '@/ErrorUtills/GlobalErrorHandler'
import useAuthStore from "@/lib/Zustand/zustand";


const LogingForm = () => {

    const { setAuth } = useAuthStore()

    const [formValue, setFormValue] = useState({
        email: "",
        password: "",
    })

    const [error, setError] = useState()

    const navigate = useNavigate()


    const LoginMutation = useMutation({
        mutationFn: async (useData) => {
            const response = await api.post('/auth/login', useData)
            console.log("response info", response)
            return response.data
        },

        onSuccess: (data) => {
            console.log("data received", data);

            if (data.token) {
                const user = data.user;
                const token = data.token;

                setAuth(user, token);
                navigate('/dashboard');
            }
        },

        onError: (error) => {
            console.log("error info", error)
            setError(extractErrorFromMesage(error))


        }
    })


    const handleInput = (e) => {
        const { name, value } = e.target;
        setFormValue({ ...formValue, [name]: value })

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("")



        if (!formValue.email || !formValue.password) {
            return setError("all field must be require")
        }

        if (!formValue.password) {
            return setError("password is incorrect")
        }
        // mutition 
        LoginMutation.mutate({
            email: formValue.email,
            password: formValue.password,
        })
    }



    // const SubmitButton = () => {
    //     const { pending } = useFormState();
    //     return (
    //         <Button className="flex justify-center gap-2 w-full" type="submit" disabled={pending}>
    //             {pending ? (
    //                 <span className="flex items-center gap-2">
    //                     <LoaderCircle className="animate-spin size-4" /> create account...
    //                 </span>
    //             ) : (
    //                 'create account'
    //             )}
    //         </Button>
    //     );
    // };


    return (
        <div className='w-lg max-w-md px-5'>
            {/* RGEGISTRATION FORM */}
            <Card>
                <CardHeader>
                    <CardTitle>
                        <p className='text-left'>create an account</p>
                    </CardTitle>
                    {/* <CardDescription>
                      <p>Enter your details Register</p>
                  </CardDescription> */}
                </CardHeader>
                <CardContent>
                    {error && (
                        <div className='p-2 mb-3 bg-destructive/10 text-destructive rounded-md text-sm text-center'>
                            <p>{error}</p>
                        </div>
                    )}
                    <form onSubmit={handleSubmit}>

                        <div className='text-left text-1xl font-medium capitalize'>
                            email
                        </div>
                        <div>
                            <Input className='space-2' name="email"
                                value={formValue.email} onChange={handleInput} placeholder='example@gmail.com' />
                        </div>
                        <div className='text-left text-1xl font-medium capitalize'>
                            password
                        </div>
                        <div>
                            <Input className='capitalize space-2' name="password"
                                value={formValue.password} onChange={handleInput} type={'password'} placeholder='********' />
                        </div>
                        <div className='p-4'>
                            <Button
                                className="flex justify-center gap-2 w-full"
                                type="submit"
                                disabled={LoginMutation.isPending}
                            >
                                {LoginMutation.isPending ? (
                                    <span className="flex items-center gap-2">
                                        <LoaderCircle className="animate-spin size-4" /> Creating account...
                                    </span>
                                ) : (
                                    'Create account'
                                )}
                            </Button>
                        </div>
                    </form>
                </CardContent>

                <CardFooter className={'flex justify-center pt-0'}>
                    <div className='capitalize text-sm'>
                        don't have alread an account ? <a onClick={() => navigate('/register')} href="" className='text-destructive cursor-pointer'>sign up</a>
                    </div>
                </CardFooter>
            </Card>

        </div>
    )
}

export default LogingForm;
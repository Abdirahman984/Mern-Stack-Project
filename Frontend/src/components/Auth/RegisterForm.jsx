import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import React, { useState } from 'react'
import { Button } from '../ui/button'
// import { useFormState } from 'react-dom'
import { LoaderCircle } from 'lucide-react'
import { useNavigate } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import api from '@/lib/ApiClient/ApiUrl'
import extractErrorFromMesage from '@/ErrorUtills/GlobalErrorHandler'

const RegisterForm = () => {

    const [formValue, setFormValue] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    })

    const [error, setError] = useState()

    // const SubmitButton = () => {
    //     const { pending } = useFormState();
    //     return (
    //         <Button className="flex justify-center gap-2 w-full" type="submit" disabled={pending}>
    //             {registerMutation.isPending ? (
    //                 <span className="flex items-center gap-2">
    //                     <LoaderCircle /> create account...
    //                 </span>
    //             ) : (
    //                 'create account'
    //             )}
    //         </Button>
    //     );
    // };

    const registerMutation = useMutation({
        mutationFn: async (useData) => {
            const response = await api.post('/auth/register', useData)
            console.log("response info", response)
            return response.data
        },

        onSuccess: (data) => {
            console.log("user registration is successfully", data)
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


        if (!formValue.name || !formValue.email || !formValue.password) {
            return setError("all field must be require")
        }

        if (formValue.password !== formValue.confirmPassword) {
            return setError("password do not much")
        }

        // mutition 

        registerMutation.mutate({
            name: formValue.name,
            email: formValue.email,
            password: formValue.password,
        })

    }

    const navigate = useNavigate()

    return (
        <div className='w-lg max-w-md px-5'>
            {/* RGEGISTRATION FORM */}
            <Card>
                <CardHeader>
                    <CardTitle>
                        <p className='text-center'>create an account</p>
                    </CardTitle>
                    <CardDescription>
                        <p className='text-sm text-center'>creating an account in just few steps</p>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {
                        <div className='p-2 bg-destructive/10 text-gray-800 rounded-md text-sm text-center capitalize'>
                            {
                                error && (
                                    <p>{error}</p>
                                )
                            }
                        </div>
                    }
                    <form onSubmit={handleSubmit}>
                        <div className='text-left text-1xl font-medium capitalize'>
                            full name
                        </div>
                        <div>
                            <Input className='capitalize space-2'
                                name="name" value={formValue.name} onChange={handleInput} placeholder='john doe' />
                        </div>
                        <div className='text-left text-1xl font-medium'>
                            email
                        </div>
                        <div>
                            <Input className='capitalize space-2' name="email"
                                value={formValue.email} onChange={handleInput} placeholder='example@gmail.com' />
                        </div>
                        <div className='text-left text-1xl font-medium capitalize'>
                            password
                        </div>
                        <div>
                            <Input className='capitalize space-2' name="password" type={"password"}
                                value={formValue.password} onChange={handleInput} placeholder='********' />
                        </div>
                        <div className='text-left text-1xl font-medium capitalize'>
                            confirm password
                        </div>
                        <div>
                            <Input className='capitalize space-2' name="confirmPassword" type={"password"}
                                value={formValue.confirmPassword} onChange={handleInput} placeholder='********' />
                        </div>
                        <div className='p-4'>
                            <Button
                                className="flex justify-center gap-2 w-full"
                                type="submit"
                                disabled={registerMutation.isPending}
                            >
                                {registerMutation.isPending ? (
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
                        have alread an account ? <a onClick={() => navigate('/login')} href="" className='text-destructive cursor-pointer'>sign in</a>
                    </div>
                </CardFooter>
            </Card>

        </div>
    )
}

export default RegisterForm


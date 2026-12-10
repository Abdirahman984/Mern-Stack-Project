import api from '@/lib/ApiClient/ApiUrl'
// import useAuthStore from '@Zustand/zustand'
import useAuthStore from "@/lib/Zustand/zustand";
import { useQuery } from '@tanstack/react-query'
import { Loader } from 'lucide-react'
import { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router'

const ProtectPage = ({ children }) => {
    const location = useLocation()
    const { setAuth, clearAuth, user, token } = useAuthStore()

    const { data, isLoading, isError, isSuccess } = useQuery({
        queryKey: ['current_user', token],
        queryFn: async () => {
            const response = await api.get('/auth/profile', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            return response.data
        },
        enabled: !!token, // Don't fetch if there is no token
        retry: 1
    })

    // error case
    useEffect(() => {
        if (isError) {
            return clearAuth();
        }
    }, [isError, Error, clearAuth])

    console.log("user ...", user)

    // success case
    useEffect(() => {
        if (isSuccess && data) {
            setAuth(data, token)
        }
    }, [data, token, setAuth, isSuccess])

    if (!token && isError) {
        return <Navigate to='/login' state={{ from: location }} />
    }


    if (isLoading) {
        return (
            <div className='flex justify-center items-center p-2'>
                <Loader className='animate-spin' />
            </div>
        )
    }

    return children
}

export default ProtectPage
import api from '@/lib/ApiClient/ApiUrl'
import useAuthStore from '@/lib/Zustand/zustand'
import { useQuery } from '@tanstack/react-query'
import { Loader } from 'lucide-react'
import { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router'

const AdminProtectedPage = ({ children }) => {
    const location = useLocation()
    const { setAuth, clearAuth, user, token } = useAuthStore()

    const { data, isLoading, isError, isSuccess } = useQuery({
        queryKey: ['current_user', token],
        queryFn: async () => {
            const response = await api.get('/auth/profile', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            return response.data
        },
        enabled: !!token,
        retry: false,
    })

    // Handle error
    useEffect(() => {
        if (isError) {
            clearAuth()
        }
    }, [isError, clearAuth])

    // Handle success (supports both { user: {...} } and direct user object)
    useEffect(() => {
        if (isSuccess && data) {
            const currentUser = data.user || data
            setAuth(currentUser, token)
        }
    }, [isSuccess, data, token, setAuth])

    // 1. No token or auth error -> go to login
    if (!token || isError) {
        return <Navigate to='/login' state={{ from: location }} replace />
    }

    // 2. Wait until profile fetch AND Zustand sync finish before checking user/role
    const currentUser = user || data?.user || data
    if (isLoading || !currentUser) {
        return (
            <div className='flex justify-center items-center p-2'>
                <Loader className='animate-spin' />
            </div>
        )
    }

    // 3. Not an admin -> redirect to a non-admin page (NOT /admin!)
    if (currentUser.role !== 'admin') {
        return <Navigate to='/dashboard' state={{ from: location }} replace />
    }

    return children
}

export default AdminProtectedPage


//     import api from '@/lib/ApiClient/ApiUrl'
//     import useAuthStore from '@/lib/Zustand/zustand'
//     import { useQuery } from '@tanstack/react-query'
//     import { Loader } from 'lucide-react'
//     import { useEffect } from 'react'
//     import { Navigate, useLocation } from 'react-router'

//     const AdminProtectedPage = ({children}) => {
//         const location = useLocation()
//         const { setAuth, clearAuth, user, token } = useAuthStore()

//         const { data, isLoading, isError, isSuccess } = useQuery({
//             queryKey: ['current_user', token],
//             queryFn: async () => {
//                 const response = await api.get('/auth/profile', {
//                     headers: {
//                         Authorization: `Bearer ${token}`
//                     }
//                 })

//                 return response.data
//             },
//             enabled: !!token, // Don't fetch if there is no token
//             retry: 1
//         })

//         // error case
//         useEffect(() => {
//             if (isError) {
//                 return clearAuth();
//             }
//         }, [isError, Error, clearAuth])

//         console.log("user ...", user)

//         // success case
//         useEffect(() => {
//             if (isSuccess && data) {
//                 setAuth(data, token)
//             }
//         }, [data, token, setAuth, isSuccess])

//         if (!user) {
//             return <Navigate to='/login' state={{ from: location }} />
//         }
//         if (user.role != 'admin') {
//             console.log("user.role", user.role)
//             return <Navigate to='/admin' state={{ from: location }} />
//         }


//         if (isLoading) {
//             return (
//                 <div className='flex justify-center items-center p-2'>
//                     <Loader className='animate-spin' />
//                 </div>
//             )

//         }
//   return children
// }

// export default AdminProtectedPage
import React from 'react'
import { ClipboardCheck } from 'lucide-react'
import { Button } from '@/components/ui/button';
import useAuthStore from '@/lib/Zustand/zustand';
import { useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
const DashboardHeader = () => {

    const { user, clearAuth } = useAuthStore()
    console.log("user info ", user)
    const navigate = useNavigate()
    const querryCalient = useQueryClient()

    const handleLogout = () => {
        if (window.confirm("are you want to logout ?")) {
            clearAuth();
            querryCalient.clear();
            navigate('/login', { replace: true })
        }


    }

    return (
        <header className='bg-white shadow-md '>
            <div className="w-full  py-4 flex items-center justify-between">

                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive">
                        <ClipboardCheck className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <h1 className="text-xl font-semibold text-foreground">Task Dashboard</h1>
                </div>

                <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                        Welcome, <span className="font-medium text-foreground">{user?.name || "User"}</span>
                    </span>

                    <Button className='bg-destructive' onClick={handleLogout}>
                        Logout
                    </Button>
                </div>
            </div>
        </header>
    )
}

export default DashboardHeader
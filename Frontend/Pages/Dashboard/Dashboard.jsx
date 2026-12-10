import DashboardHeader from '@/components/DashboardSection/DashboardHeader'
import DashboardWelcome from '@/components/DashboardSection/DashboardWelcome'
import TaskForm from '@/components/Task_Manager/TaskForm'
import TaskList from '@/components/Task_Manager/TaskList'
import api from '@/lib/ApiClient/ApiUrl'
import { useQuery } from '@tanstack/react-query'
import { Loader } from 'lucide-react'
import { useState } from 'react'

const Dashboard = () => {
    const [showCreateForm, setShowCreateForm] = useState(false)
    const [editTask, setEditTask] = useState(null)

    const handleFormClose = () => {
        setShowCreateForm(false)
        setEditTask(null)
    }

    const onCreateTask = () => {
        setShowCreateForm(true)
    }

    const handleEdit = (task) => {
        setEditTask(task)
        setShowCreateForm(true)
    }


    const handleStatusChange = async (taskId, statusData) => {
        // TODO : MUTATION TO UPDATE TASK STATUS
        // This function will be called when the status of a task is changed
    }

    const taskQuerry = useQuery({
        queryKey: ['/tasks'],
        queryFn: async () => {
            const response = await api.get('/tasks')
            return response.data
        },
        retry: 1
    })


    if (taskQuerry.isLoading) {
        return (
            <div className='flex h-screen items-center justify-center'>
                <Loader className='animate-spin' />
            </div>
        )
    }


    if (taskQuerry.isError) {
        return (
            <div className='flex h-screen items-center justify-center'>
                <p className='text-red-500'>Error loading tasks: {taskQuerry.error.message}</p>
            </div>
        )
    }

    return (
        <div className='space-y-2 px-4 capitalize'>
            {/* Dashboard header */}
            <DashboardHeader />
            {/* Dashboard main  */}
            <main className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6'>
                {/* welcome section  */}
                <DashboardWelcome
                    showCreateForm={showCreateForm}
                    onCreateTask={onCreateTask}
                />
                {/* task list */}
                <TaskList
                    tasks={taskQuerry.data || []}
                    isLoading={taskQuerry.isLoading}
                    onEdit={handleEdit}
                    onStatusChange={handleStatusChange}
                />
                <TaskForm
                    task={editTask}
                    open={showCreateForm || !!editTask}
                    onOpenChange={handleFormClose}

                />
            </main>
        </div>
    )
}

export default Dashboard
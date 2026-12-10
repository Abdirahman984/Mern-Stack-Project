import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { useEffect, useState } from 'react';
import { Textarea } from '../ui/textarea';
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Button } from '../ui/button';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/ApiClient/ApiUrl';
import { toast } from 'sonner';
import extractErrorFromMesage from '@/ErrorUtills/GlobalErrorHandler';

const TASK_STATUSES = [
    { value: 'Not Started', label: 'Not Started' },
    { value: 'In Progress', label: 'In Progress' },
    { value: 'Completed', label: 'Completed' }
];

const INITIAL_FORM_STATE = {
    title: '',
    description: '',
    status: 'Not Started',
    dueDate: ''
};

const TaskForm = ({ task, open = true, onOpenChange }) => {
    const [validationError, setValidationError] = useState('');
    const [formValues, setFormValues] = useState(INITIAL_FORM_STATE);
    const queryClient = useQueryClient();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormValues((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleStatusChange = (value) => {
        setFormValues((prev) => ({
            ...prev,
            status: value
        }));
    };

    const handleCancel = () => {
        onOpenChange?.(false);
    };

    const createTaskMutation = useMutation({
        mutationFn: async (taskData) => {
            const response = await api.post('/tasks', taskData);
            return response.data;
        },
        onSuccess: () => {
            toast.success('Task created successfully', { description: 'Your task has been created.' });
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            onOpenChange?.(false);
            setFormValues(INITIAL_FORM_STATE);
        },
        onError: (error) => {
            const msg = extractErrorFromMesage(error);
            toast.error(`Error creating task: ${msg}`, { description: 'Please try again.' });
            setValidationError(msg);
        }
    });

    const updatedMutation = useMutation({
        mutationFn: async (taskData) => {
            const response = await api.put(`/tasks/${task._id}`, taskData);
            return response.data;
        },
        onSuccess: () => {
            toast.success('Task updated successfully', { description: 'Your task has been updated.' });
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            onOpenChange?.(false);
            setFormValues(INITIAL_FORM_STATE);
        },
        onError: (error) => {
            const msg = extractErrorFromMesage(error);
            toast.error(`Error updating task: ${msg}`, { description: 'Please try again.' });
            setValidationError(msg);
        }
    });

    useEffect(() => {
        if (task) {
            setFormValues({
                title: task.title || '',
                description: task.description || '',
                status: task.status || 'Not Started',
                dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
            });
        } else {
            setFormValues(INITIAL_FORM_STATE);
        }
        setValidationError('');
    }, [task, open]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formValues.title.trim()) {
            setValidationError('Title is required');
            return;
        }

        const taskData = {
            title: formValues.title.trim(),
            description: formValues.description.trim() || '',
            status: formValues.status,
            dueDate: formValues.dueDate ? new Date(formValues.dueDate).toISOString() : null
        };

        if (task) {
            updatedMutation.mutate(taskData);
        } else {
            createTaskMutation.mutate(taskData);
        }
    };

    const isSubmitting = createTaskMutation.isPending || updatedMutation.isPending;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-lg font-semibold">
                        {task ? 'Edit Task' : 'Create New Task'}
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground">
                        {task ? 'Update the details of your task below.' : 'Fill in the details below to create a new task.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {validationError && (
                        <p className="text-sm text-destructive">{validationError}</p>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="title">Title *</Label>
                        <Input
                            id="title"
                            name="title"
                            type="text"
                            value={formValues.title}
                            onChange={handleInputChange}
                            placeholder="Enter task title"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            name="description"
                            value={formValues.description}
                            onChange={handleInputChange}
                            placeholder="Enter task description"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Status</Label>
                        <Select
                            value={formValues.status}
                            onValueChange={handleStatusChange}
                        >
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                                {TASK_STATUSES.map((status) => (
                                    <SelectItem key={status.value} value={status.value}>
                                        {status.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="dueDate">Due Date</Label>
                        <Input
                            id="dueDate"
                            name="dueDate"
                            type="date"
                            value={formValues.dueDate}
                            onChange={handleInputChange}
                        />
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleCancel}
                            disabled={isSubmitting}
                        >
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default TaskForm;


// import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog'
// import { Label } from '../ui/label'
// import { Input } from '../ui/input'
// import { useEffect, useState } from 'react'
// import { Textarea } from '../ui/textarea'
// import {
//     Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
// } from "@/components/ui/select"
// import { Button } from '../ui/button'
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
// import api from '@/lib/ApiClient/ApiUrl'
// import useAuthStore from '@/lib/Zustand/zustand'
// import { toast } from 'sonner'
// import extractErrorFromMesage from '@/ErrorUtills/GlobalErrorHandler'

// const TASK_STATUSES = [
//     { value: 'Not Started', label: 'Not Started' },
//     { value: 'In Progress', label: 'In Progress' },
//     { value: 'Completed', label: 'Completed' }
// ];

// const TaskForm = ({ task, open = true, onOpenChange }) => {

//     const { token } = useAuthStore
//     console.log("token info ---", token)


//     const [validationError, setValidationError] = useState('')
//     // State for form values
//     const [formValues, setFormValues] = useState({
//         title: '',
//         description: '',
//         status: 'Not Started',
//         dueDate: ''
//     })


//     const handleInputChange = (e) => {
//         const { name, value } = e.target
//         setFormValues({
//             ...formValues,
//             [name]: value
//         })
//     }

//     const handleStatusChange = (value) => {
//         setFormValues({
//             ...formValues,
//             status: value
//         })
//     }

//     const handleCancel = () => {
//         onOpenChange?.(false)
//     }

//     const { data, isLoading, isError } = useQuery({
//         queryKey: ['/tasks'],
//         queryFn: async () => {
//             const response = await api.get('/tasks')
//             return response.data()
//         }
//     })

//     const queryClient = useQueryClient()

//     const createTaskMutation = useMutation({
//         mutationFn: async (taskData) => {
//             const response = await api.post('/tasks', taskData)
//             return response.data
//         },

//         onSuccess: (data) => {
//             console.log("cretad task", data)
//             toast.success('Task Has been created successfully', { description: 'Your task has been created.' })
//             queryClient.invalidateQueries(['tasks']),
//                 onOpenChange?.(false);
//             setFormValues({
//                 title: '',
//                 description: '',
//                 status: 'Not Started',
//                 dueDate: ''
//             });

//         },

//         onError: (error) => {
//             console.error("error occured creating task", error)
//             toast.error(`Error creating task: ${extractErrorFromMesage(error)}`, { description: 'Please try again.' });
//             setValidationError(extractErrorFromMesage(error));
//         }

//     })

//     const updatedMutation = useMutation({
//         mutationFn: async (taskData) => {
//             const response = await api.put(`/tasks/${task._id}`, taskData)
//             return response.data
//         },

//         onSuccess: (data) => {
//             toast.success('Task updated successfully', { description: 'Your task has been updated.' });
//             queryClient.invalidateQueries(['tasks']);
//             onOpenChange?.(false);
//             setFormValues({
//                 title: '',
//                 description: '',
//                 status: 'Not Started',
//                 dueDate: ''
//             });
//             console.log("Task updated successfully:", data);
//         }
//     })

//     useEffect(() => {

//         if (task) {
//             setFormValues({
//                 title: task.title || '',
//                 description: task.description || '',
//                 status: task.status || 'Not Started',
//                 dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
//             });
//         } else {
//             setFormValues({
//                 title: '',
//                 description: '',
//                 status: 'pending',
//                 dueDate: ''
//             });
//         }
//         setValidationError(null);

//     }, [task, open])

//     const handleSubmit = (e) => {
//         e.preventDefault();

//         if (!formValues.title) {
//             setValidationError('Title is required');
//             return;
//         }
//         const taskData = {
//             title: formValues.title.trim(),
//             description: formValues.description.trim() || '',
//             status: formValues.status,
//             dueDate: formValues.dueDate ? new Date(formValues.dueDate).toISOString() : null
//         }

//         if (task) {
//             updatedMutation.mutate(taskData)
//         } else {
//             createTaskMutation.mutate(taskData)
//         }



//     }

//     return (
//         <div>
//             <Dialog open={open} onOpenChange={onOpenChange} className="sm:max-w-125">
//                 <DialogContent>
//                     <DialogHeader>
//                         <DialogTitle className="text-lg font-semibold">
//                             create new task
//                         </DialogTitle>
//                         <DialogDescription className="text-sm text-muted-foreground">
//                             fill in this below to create new task
//                         </DialogDescription>
//                     </DialogHeader>
//                     <form onSubmit={handleSubmit} className='space-y-2'>
//                         <div className="space-y-2">
//                             <Label htmlFor="title">Title *</Label>
//                             <Input
//                                 id="title"
//                                 name="title"
//                                 type="text"
//                                 value={formValues.title}
//                                 onChange={handleInputChange}
//                                 placeholder="Enter task title"
//                                 required
//                             />
//                         </div>

//                         <div className="space-y-2">
//                             <Label htmlFor="title">Description</Label>
//                             <Textarea
//                                 id="description"
//                                 name="description"
//                                 type="text"
//                                 value={formValues.description}
//                                 onChange={handleInputChange}
//                                 placeholder="Enter task description"
//                                 required
//                             />
//                         </div>

//                         <div className="space-y-2">
//                             <Select
//                                 value={formValues.status}
//                                 onValueChange={handleStatusChange}
//                             >
//                                 <SelectTrigger className="w-full">
//                                     <SelectValue placeholder="status" />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                     {TASK_STATUSES.map((status) => (
//                                         <SelectItem key={status.value} value={status.value}>
//                                             {status.label}
//                                         </SelectItem>
//                                     ))}
//                                 </SelectContent>
//                             </Select>
//                         </div>

//                         <div className="space-y-2">
//                             <Label htmlFor="dueDate">Due Date</Label>
//                             <Input
//                                 id="dueDate"
//                                 name="dueDate"
//                                 type="date"
//                                 value={formValues.dueDate}
//                                 onChange={handleInputChange}
//                             />
//                         </div>
//                         <DialogFooter>
//                             <Button className='bg-destructive' onClick={handleCancel}>handle cancel</Button>
//                             <Button type="submit" disabled={isLoading}>
//                                 {isLoading ? (
//                                     <span className="flex items-center gap-2">
//                                         <Loader size="sm" />
//                                         {task ? 'Updating...' : 'Creating...'}
//                                     </span>
//                                 ) : (
//                                     task ? 'Update Task' : 'Create Task'
//                                 )}
//                             </Button>
//                         </DialogFooter>
//                     </form>

//                 </DialogContent>
//             </Dialog>
//         </div>
//     )
// }

// export default TaskForm
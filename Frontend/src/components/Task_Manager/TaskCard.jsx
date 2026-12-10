import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '../ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Calendar, Edit2, Loader2, MoreVertical, Trash } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import api from '@/lib/ApiClient/ApiUrl';

const STATUS_CONFIG = {
    'Not Started': { variant: 'destructive', label: 'Not Started', color: 'text-yellow-600' },
    'In Progress': { variant: 'default', label: 'In Progress', color: 'text-blue-600' },
    Completed: { variant: 'outline', label: 'Completed', color: 'text-green-600' },
};

const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

const TaskCard = ({ task, onEdit, isLoading = false }) => {
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const queryClient = useQueryClient();

    const isOverdue = (dueDate) => {
        if (!dueDate || task.status?.toLowerCase() === 'completed') return false;
        return new Date(dueDate) < new Date();
    };

    const dueDate = formatDate(task.dueDate);
    const overdue = isOverdue(task.dueDate);
    const statusConfig = STATUS_CONFIG[task.status] || STATUS_CONFIG['Not Started'];

    const deleteMutation = useMutation({
        mutationFn: async (taskId) => {
            const response = await api.delete(`/tasks/${taskId}`);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] });
            toast.success('Task deleted successfully');
            setShowDeleteDialog(false);
        },
        onError: (error) => {
            toast.error(`Error deleting task: ${error.message}`);
            console.error('Error deleting task:', error);
        },
    });

    const handleDeleteConfirm = () => {
        deleteMutation.mutate(task._id);
    };

    return (
        <div>
            <Card className="w-full transition-shadow hover:shadow-md">
                <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg leading-tight">{task?.title}</CardTitle>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    disabled={isLoading || deleteMutation.isPending}
                                    className="h-8 w-8 shrink-0 p-0"
                                >
                                    <span className="sr-only">Open menu</span>
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => onEdit(task)}>
                                    <Edit2 className="mr-2 h-4 w-4" />
                                    Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => setShowDeleteDialog(true)}
                                    className="text-red-600 focus:text-red-600"
                                >
                                    <Trash className="mr-2 h-4 w-4" />
                                    Delete
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <div>
                        <Badge variant={statusConfig.variant} className="shrink-0">
                            {statusConfig.label}
                        </Badge>
                    </div>
                </CardHeader>

                <CardContent className="space-y-3">
                    {task.description && (
                        <p className="text-muted-foreground text-sm leading-relaxed">{task.description}</p>
                    )}

                    {dueDate && (
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">Due:</span>
                            <Badge variant={overdue ? 'destructive' : 'outline'} className="text-xs">
                                {dueDate}
                                {overdue && ' (Overdue)'}
                            </Badge>
                        </div>
                    )}

                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                        <span>Created: {formatDate(task.createdAt)}</span>
                        <span className={statusConfig.color}>{statusConfig.label}</span>
                    </div>
                </CardContent>
            </Card>

            <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the task "{task.title}".
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleteMutation.isPending}>Cancel</AlertDialogCancel>
                        <Button
                            variant="destructive"
                            onClick={handleDeleteConfirm}
                            disabled={deleteMutation.isPending}
                        >
                            {deleteMutation.isPending ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Deleting...
                                </span>
                            ) : (
                                'Delete'
                            )}
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
};

export default TaskCard;


// import { useState } from 'react'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '../ui/badge';
// import { Button } from "@/components/ui/button"
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu"
// import {
//     AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
// } from "@/components/ui/alert-dialog"
// import { Calendar, Edit2, Loader, MoreVertical, Trash } from 'lucide-react';
// import { useMutation, useQueryClient } from '@tanstack/react-query';
// import { toast } from 'sonner';
// import api from '@/lib/ApiClient/ApiUrl';

// const TaskCard = ({ task, onEdit, isLoading = false }) => {

//     const [showDeleteDialog, setShowDeleteDialog] = useState(false);

//     const STATUS_CONFIG = {
//         'Not Started': {
//             variant: 'destructive',
//             label: 'Not Started',
//             color: 'text-yellow-600'
//         },
//         'In Progress': {
//             variant: 'default',
//             label: 'In Progress',
//             color: 'text-blue-600'
//         },
//         'Completed': {
//             variant: 'outline',
//             label: 'Completed',
//             color: 'text-green-600',
//         }
//     };


//     const formatDate = (dateString) => {
//         if (!dateString) return null;
//         return new Date(dateString).toLocaleDateString('en-US', {
//             year: 'numeric',
//             month: 'short',
//             day: 'numeric'
//         });
//     };

//     const isOverdue = (dueDate) => {
//         if (!dueDate || task.status === 'Completed') return false;
//         return new Date(dueDate) < new Date();
//     };


//     const dueDate = formatDate(task.dueDate);
//     const overdue = isOverdue(task.dueDate);

//     const Status_Config = STATUS_CONFIG[task.status] || STATUS_CONFIG['Not Started']

//     const QueryClient = useQueryClient()

//     const deleteMutation = useMutation({
//         mutationFn: async () => {
//             const response = await api.delete(`/tasks/${task._id}`);
//             return response.data;
//         },
//         onSuccess: () => {
//             QueryClient.invalidateQueries(['tasks']);
//             toast.success('Task deleted successfully', { op });
//         },
//         onError: (error) => {
//             toast.error(`Error deleting task: ${error.message}`);
//             console.error("Error deleting task:", error);
//         }
//     })


//     const handleDeleteConfirm = async () => {

//         try {
//             await deleteMutation.mutateAsync(task._id);
//             setShowDeleteDialog(false);
//         } catch (error) {
//             console.error("Error confirming delete:", error);
//             toast.error(`Error confirming delete: ${error.message}`);
//         }
//     }



//     return (
//         <div>
//             <Card className="w-full  transition-shadow hover:shadow-md">
//                 <CardHeader className="pb-3">
//                     <div className="flex items-start justify-between">
//                         <CardTitle className="text-lg leading-tight">{task?.title}</CardTitle>
//                     </div>

//                     <div className='flex justify-between items-center gap-2'>
//                         <Badge variant={Status_Config?.variant} className={'shrink-0'}>
//                             {Status_Config?.label}
//                         </Badge>

//                         <div>
//                             {/* Dprodown */}
//                             <DropdownMenu>
//                                 <DropdownMenuTrigger asChild>
//                                     <Button
//                                         variant="ghost"
//                                         size="sm"
//                                         // disabled={isLoading}
//                                         className="h-8 w-8 p-0"
//                                     >
//                                         <span className="sr-only">Open menu</span>
//                                         <MoreVertical className="h-4 w-4" />
//                                     </Button>
//                                 </DropdownMenuTrigger>

//                                 <DropdownMenuContent align="end">
//                                     <DropdownMenuItem
//                                         onClick={() => onEdit(task)}
//                                     >
//                                         <Edit2 className="mr-2 h-4 w-4" />
//                                         Edit
//                                     </DropdownMenuItem>
//                                     <DropdownMenuItem
//                                         onClick={() => setShowDeleteDialog(true)}
//                                     >
//                                         <Trash className="mr-2 h-4 w-4" />
//                                         Delete
//                                     </DropdownMenuItem>
//                                 </DropdownMenuContent>
//                             </DropdownMenu>

//                         </div>

//                     </div>
//                 </CardHeader>

//                 <CardContent className="space-y-3">
//                     {/* description */}
//                     {
//                         task.description && (
//                             <p className='text-muted-foreground text-sm leading-relaxed'>{task.description}</p>
//                         )
//                     }

//                     {/* due date */}

//                     {

//                         dueDate && (
//                             <div className="flex items-center gap-2">
//                                 <Calendar className="h-4 w-4 text-muted-foreground" />
//                                 <span className="text-sm text-muted-foreground">Due:</span>
//                                 <Badge
//                                     variant={overdue ? "destructive" : "outline"}
//                                     className="text-xs"
//                                 >
//                                     {dueDate}
//                                     {overdue && ' (Overdue)'}
//                                 </Badge>
//                             </div>
//                         )
//                     }


//                     {/* Simple status indicator */}
//                     <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
//                         <span>Created: {formatDate(task.createdAt)}</span>
//                         <span className={Status_Config.color}>
//                             {Status_Config.label}
//                         </span>
//                     </div>




//                 </CardContent>

//             </Card>
//             {/* Delete Confirmation Dialog */}
//             <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
//                 <AlertDialogContent>

//                     <AlertDialogHeader>
//                         <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//                         <AlertDialogDescription>
//                             This action cannot be undone. This will permanently delete the task "{task.title}".
//                         </AlertDialogDescription>
//                     </AlertDialogHeader>

//                     <AlertDialogFooter>
//                         <AlertDialogCancel>Cancel</AlertDialogCancel>
//                         <AlertDialogAction
//                             onClick={handleDeleteConfirm}
//                             className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
//                         >

//                             {deleteMutation.isPending ? (
//                                 <span className="flex items-center gap-2">
//                                     <Loader size="sm" />
//                                     Deleting...
//                                 </span>
//                             ) : (
//                                 'Delete'
//                             )}

//                         </AlertDialogAction>
//                     </AlertDialogFooter>
//                 </AlertDialogContent>
//             </AlertDialog>


//         </div>


//     )
// }

// export default TaskCard
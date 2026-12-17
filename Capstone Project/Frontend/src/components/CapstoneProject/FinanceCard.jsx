import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {DropdownMenu,DropdownMenuContent,DropdownMenuItem,DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from 'react';
import { Calendar, Edit2, Loader, MoreVertical, Trash } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/Library/Api/ApiClient';
import { toast } from 'sonner';

const TRANS_TYPE_CONFIG = {
  expense: {
    variant: 'destructive',
    label: 'Expense',
    color: 'text-red-600',
    sign: '-',
  },
  income: {
    variant: 'default',
    label: 'Income',
    color: 'text-emerald-600',
    sign: '+',
  },
};

const FinanceCard = ({ trans, onEdit }) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const queryClient = useQueryClient();

  const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const dueDate = formatDate(trans?.dueDate);
  const isOverdue = trans?.dueDate && new Date(trans.dueDate) < new Date();

  const deleteMutation = useMutation({
    mutationFn: async () => {
      // Matches backend: router.delete('/delete/:id', deletedTransaction)
      const response = await api.delete(`/transactions/delete/${trans._id}`);
      return response.data;
    },
    onSuccess: () => {
      // Matches queryKey in DashboardPage.jsx
      queryClient.invalidateQueries({ queryKey: ['transaction'] });
      toast.success('Transaction deleted successfully');
      setShowDeleteDialog(false);
    },
    onError: (error) => {
      toast.error(`Error deleting transaction: ${error.message}`);
      console.error("Error deleting transaction:", error);
    },
  });

  const handleDeleteConfirm = async () => {
    await deleteMutation.mutateAsync();
  };

  const typeConfig = TRANS_TYPE_CONFIG[trans?.type] || TRANS_TYPE_CONFIG.expense;

  return (
    <>
      <Card className="w-full transition-shadow hover:shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <CardTitle className="text-lg leading-tight">{trans?.title}</CardTitle>
              <p className={`text-xl font-bold mt-1 ${typeConfig.color}`}>
                {typeConfig.sign}${Number(trans?.amount || 0).toLocaleString()}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="capitalize shrink-0">
                {trans?.category}
              </Badge>

              <DropdownMenu>
                <DropdownMenuTrigger className="inline-flex items-center justify-center rounded-md text-sm font-medium hover:bg-accent hover:text-accent-foreground h-8 w-8 p-0">
                  <span className="sr-only">Open menu</span>
                  <MoreVertical className="h-4 w-4" />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit(trans)}>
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
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          {dueDate ? (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Due:</span>
              <Badge variant={isOverdue ? "destructive" : "outline"} className="text-xs">
                {dueDate}
                {isOverdue && ' (Overdue)'}
              </Badge>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>No due date</span>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
            <span>Created: {formatDate(trans?.createdAt) || 'Just now'}</span>
            <span className={`font-medium capitalize ${typeConfig.color}`}>
              {typeConfig.label}
            </span>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the transaction "{trans?.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              disabled={deleteMutation.isPending}
              className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
            >
              {deleteMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <Loader className="h-4 w-4 animate-spin" />
                  Deleting...
                </span>
              ) : (
                'Delete'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default FinanceCard;


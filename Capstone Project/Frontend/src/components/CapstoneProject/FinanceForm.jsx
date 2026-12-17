import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader } from 'lucide-react';
import { useEffect, useState } from 'react';
import { extractErrorMessages } from '@/Utills/errorUtills';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import api from '@/Library/Api/ApiClient';
import { toast } from 'sonner';


const TRANSACTION_TYPES = [
    { value: 'expense', label: 'Expense' },
    { value: 'income', label: 'Income' },
];

const TRANSACTION_CATEGORIES = [
    { value: 'food', label: 'Food' },
    { value: 'rent', label: 'Rent' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'gym', label: 'Gym' },
    { value: 'salary', label: 'Salary' },
    { value: 'other', label: 'Other' },
];

const FinanceForm = ({ trans, open = true, onOpenChange }) => {
    const [formValues, setFormValues] = useState({
        title: '',
        amount: '',
        type: 'expense',
        category: 'other',
        dueDate: '',
    });
    const [validationError, setValidationError] = useState(null);

    useEffect(() => {
        if (trans) {
            setFormValues({
                title: trans.title || '',
                amount: trans.amount || '',
                type: trans.type || 'expense',
                category: trans.category || 'other',
                dueDate: trans.dueDate ? new Date(trans.dueDate).toISOString().split('T')[0] : '',
            });
        } else {
            setFormValues({
                title: '',
                amount: '',
                type: 'expense',
                category: 'other',
                dueDate: '',
            });
        }
        setValidationError(null);
    }, [trans, open]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormValues((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCancel = () => {
        onOpenChange?.(false);
    };

    const queryClient = useQueryClient();

    const createTranMutation = useMutation({
        mutationFn: async (transData) => {
            const response = await api.post('/transactions/register', transData);
            return response.data;
        },
        onSuccess: () => {
            toast.success('Transaction created successfully');
            queryClient.invalidateQueries({ queryKey: ['transaction'] });
            onOpenChange?.(false);
        },
        onError: (error) => {
            const msg = extractErrorMessages(error);
            toast.error(`Error creating transaction: ${msg}`);
            setValidationError(msg);
        },
    });

    const updateTransMutation = useMutation({
        mutationFn: async (transData) => {
            // Matches backend: router.put('/update/:id', upadateTransaction)
            const response = await api.put(`/transactions/update/${trans._id}`, transData);
            return response.data;
        },
        onSuccess: () => {
            toast.success('Transaction updated successfully');
            queryClient.invalidateQueries({ queryKey: ['transaction'] });
            onOpenChange?.(false);
        },
        onError: (error) => {
            const msg = extractErrorMessages(error);
            toast.error(`Error updating transaction: ${msg}`);
            setValidationError(msg);
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formValues.title.trim()) {
            setValidationError('Title is required');
            return;
        }

        if (!formValues.amount || Number(formValues.amount) <= 0) {
            setValidationError('Please enter a valid amount');
            return;
        }

        const payload = {
            title: formValues.title.trim(),
            amount: Number(formValues.amount),
            type: formValues.type,
            category: formValues.category,
            dueDate: formValues.dueDate ? new Date(formValues.dueDate).toISOString() : null,
        };

        if (trans) {
            updateTransMutation.mutate(payload);
        } else {
            createTranMutation.mutate(payload);
        }
    };

    const displayError =
        validationError ||
        (createTranMutation.error && extractErrorMessages(createTranMutation.error)) ||
        (updateTransMutation.error && extractErrorMessages(updateTransMutation.error));

    const isLoading = createTranMutation.isPending || updateTransMutation.isPending;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-lg font-semibold">
                        {trans ? 'Edit Transaction' : 'Create New Transaction'}
                    </DialogTitle>
                    <DialogDescription className="text-sm text-muted-foreground">
                        Fill in the details below to {trans ? 'update your' : 'record a new'} transaction.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {displayError && (
                        <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">
                            {displayError}
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="title">Title *</Label>
                        <Input
                            id="title"
                            name="title"
                            type="text"
                            value={formValues.title}
                            onChange={handleInputChange}
                            placeholder="e.g. Buying new shoes"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount *</Label>
                        <Input
                            id="amount"
                            name="amount"
                            type="number"
                            min="1"
                            step="any"
                            value={formValues.amount}
                            onChange={handleInputChange}
                            placeholder="e.g. 1000"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Type *</Label>
                            <Select
                                value={formValues.type}
                                onValueChange={(value) => setFormValues((prev) => ({ ...prev, type: value }))}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent>
                                    {TRANSACTION_TYPES.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>Category *</Label>
                            <Select
                                value={formValues.category}
                                onValueChange={(value) => setFormValues((prev) => ({ ...prev, category: value }))}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {TRANSACTION_CATEGORIES.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="dueDate">Due Date (Optional)</Label>
                        <Input
                            id="dueDate"
                            name="dueDate"
                            type="date"
                            value={formValues.dueDate}
                            onChange={handleInputChange}
                        />
                    </div>

                    <DialogFooter className="flex justify-end space-x-2 pt-2">
                        <Button type="button" variant="outline" onClick={handleCancel}>
                            Cancel
                        </Button>

                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? (
                                <span className="flex items-center gap-2">
                                    <Loader className="h-4 w-4 animate-spin" />
                                    {trans ? 'Updating...' : 'Creating...'}
                                </span>
                            ) : (
                                trans ? 'Update Transaction' : 'Create Transaction'
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default FinanceForm;


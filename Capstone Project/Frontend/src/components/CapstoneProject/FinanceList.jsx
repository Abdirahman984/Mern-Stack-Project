import React, { useState } from 'react';
import { ClipboardCheck, Search, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import FinanceCard from './FinanceCard';

const FinanceList = ({ trans = [], onEdit }) => {
    const [searchTerm, setSearchTerm] = useState('');

    // Ensure trans is always an array
    const transactionArray = Array.isArray(trans) ? trans : trans?.transactions || [];

    // Filter transactions based on search term
    const filteredTransactions = transactionArray.filter((item) => {
        const query = searchTerm.toLowerCase();
        const matchesTitle = item.title?.toLowerCase().includes(query);
        const matchesCategory = item.category?.toLowerCase().includes(query);
        return matchesTitle || matchesCategory;
    });

    // Calculate financial totals
    const totalIncome = transactionArray
        .filter((item) => item.type === 'income')
        .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    const totalExpenses = transactionArray
        .filter((item) => item.type === 'expense')
        .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    const totalBalance = totalIncome - totalExpenses;

    const categorizedTransactions = {
        all: filteredTransactions,
        expense: filteredTransactions.filter((item) => item.type === 'expense'),
        income: filteredTransactions.filter((item) => item.type === 'income'),
        upcoming: filteredTransactions.filter((item) => Boolean(item.dueDate)),
    };

    const TransactionGrid = ({ items = [], emptyMessage }) => {
        if (items.length === 0) {
            return (
                <div className="text-center py-12 bg-card rounded-xl border border-dashed">
                    <div className="mx-auto max-w-md">
                        <ClipboardCheck className="mx-auto h-12 w-12 text-muted-foreground" />
                        <h3 className="mt-4 text-sm font-medium text-foreground">No transaction found</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{emptyMessage}</p>
                    </div>
                </div>
            );
        }

        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item) => (
                    <FinanceCard
                        key={item._id}
                        trans={item}
                        onEdit={onEdit}
                    />
                ))}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* 1. 4 Summary Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-card p-5 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-muted-foreground">Total Balance</p>
                        <Wallet className="h-4 w-4 text-slate-600" />
                    </div>
                    <p className={`text-2xl font-bold mt-2 ${totalBalance < 0 ? 'text-red-600' : 'text-slate-900'}`}>
                        ${totalBalance.toLocaleString()}
                    </p>
                </div>

                <div className="bg-card p-5 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-muted-foreground">Total Income</p>
                        <TrendingUp className="h-4 w-4 text-emerald-500" />
                    </div>
                    <p className="text-2xl font-bold text-emerald-600 mt-2">
                        +${totalIncome.toLocaleString()}
                    </p>
                </div>

                <div className="bg-card p-5 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-muted-foreground">Total Expenses</p>
                        <TrendingDown className="h-4 w-4 text-red-500" />
                    </div>
                    <p className="text-2xl font-bold text-red-600 mt-2">
                        -${totalExpenses.toLocaleString()}
                    </p>
                </div>

                <div className="bg-card p-5 rounded-xl border shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-muted-foreground">Total Transactions</p>
                        <div className="h-2.5 w-2.5 rounded-full bg-blue-500"></div>
                    </div>
                    <p className="text-2xl font-bold mt-2">{transactionArray.length}</p>
                </div>
            </div>

            {/* 2. Search Input (Own Row) */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 text-muted-foreground transform -translate-y-1/2" />
                <Input
                    type="text"
                    placeholder="Search by title or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white"
                />
            </div>

            {/* 3. Filter Tabs & Full-Width Cards Grid (Separate Below Search) */}
            <Tabs defaultValue="all" orientation="horizontal" className="w-full flex flex-col">
                <TabsList className="w-full grid grid-cols-4 h-11">
                    <TabsTrigger value="all" className="flex items-center gap-2">
                        All
                        <Badge variant="secondary">{categorizedTransactions.all.length}</Badge>
                    </TabsTrigger>

                    <TabsTrigger value="income" className="flex items-center gap-2">
                        Income
                        <Badge variant="secondary">{categorizedTransactions.income.length}</Badge>
                    </TabsTrigger>

                    <TabsTrigger value="expense" className="flex items-center gap-2">
                        Expenses
                        <Badge variant="secondary">{categorizedTransactions.expense.length}</Badge>
                    </TabsTrigger>

                    <TabsTrigger value="upcoming" className="flex items-center gap-2">
                        Upcoming Due
                        <Badge variant="secondary">{categorizedTransactions.upcoming.length}</Badge>
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-6">
                    <TransactionGrid
                        items={categorizedTransactions.all}
                        emptyMessage="Click '+ Add Transaction' to record your first income or expense."
                    />
                </TabsContent>

                <TabsContent value="income" className="mt-6">
                    <TransactionGrid
                        items={categorizedTransactions.income}
                        emptyMessage="No income transactions found."
                    />
                </TabsContent>

                <TabsContent value="expense" className="mt-6">
                    <TransactionGrid
                        items={categorizedTransactions.expense}
                        emptyMessage="No expense transactions found."
                    />
                </TabsContent>

                <TabsContent value="upcoming" className="mt-6">
                    <TransactionGrid
                        items={categorizedTransactions.upcoming}
                        emptyMessage="No transactions with a due date found."
                    />
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default FinanceList;

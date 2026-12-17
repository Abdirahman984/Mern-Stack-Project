import FinanceForm from "@/components/CapstoneProject/FinanceForm"
import FinanceList from "@/components/CapstoneProject/FinanceList"
import DashboardHeaders from "@/components/DashboardSection/DashboardHeaders"
import DashboardWelcome from "@/components/DashboardSection/DashboardWelcome"
import api from "@/Library/Api/ApiClient"
import { useQuery } from "@tanstack/react-query"
import { Loader } from "lucide-react"
import { useState } from "react"

const DashboardPage = () => {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingTrans, setEditingTrans] = useState(null)


  const handleFormClose = () => {
    setShowCreateForm(false)
    setEditingTrans(null)
  }

  const handleCreateTransactionkClick = () => {
    setShowCreateForm(true)
  }


  const transactionQuery = useQuery({
    queryKey: ['transaction'],
    queryFn: async () => {
      const response = await api.get('/transactions');
      return response.data;
    },
    retry: 1,
  })



  const handleEditTrans = (trans) => {
    setEditingTrans(trans)
    setShowCreateForm(true)
  }



  const handleStatusChange = async (transId, statusData) => {
    // TODO : MUTATION TO UPDATE TASK STATUS
    // This function will be called when the status of a task is changed
  }

  if (transactionQuery.isLoading) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <Loader className='animate-spin' />
      </div>
    )
  }

  if (transactionQuery.isError) {
    return (
      <div className='flex h-screen items-center justify-center'>
        <p className='text-red-500'>Error loading transaction: {transactionQuery.error.message}</p>
      </div>
    )
  }
  return (
    <div className='min-h-screen bg-background'>

      {/* header */}

      <DashboardHeaders />

      {/* Main content */}
      <main className='max-w-5xl mx-auto px-4 py-8 space-y-6'>

        {/* Welcome Section */}
        <DashboardWelcome
          showCreateForm={showCreateForm}
          onCreateTransaction={handleCreateTransactionkClick}
        />
        {/* Tasks Section */}
        <div>
          <FinanceList
            trans={transactionQuery.data || []}
            isLoading={transactionQuery.isLoading}
            onEdit={handleEditTrans}
            onStatusChange={handleStatusChange}
          />
        </div>
      </main>

      {/* Task Dialog Form */}

      <FinanceForm
        trans={editingTrans}
        open={showCreateForm || !!editingTrans}
        onOpenChange={handleFormClose}
      />

    </div>
  )
}

export default DashboardPage
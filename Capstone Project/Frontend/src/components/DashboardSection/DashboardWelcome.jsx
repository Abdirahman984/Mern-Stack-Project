import React from 'react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import useAuthStore from '@/Library/AuthStore/authStore'
const DashboardWelcome = ({ onCreateTransaction }) => {
    const user = useAuthStore((state) => state.user)
  return (
    <div>
          <Card className="border-0 shadow-sm bg-linear-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 capitalize">
              <CardHeader className="pb-2">

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1 flex flex-col items-start">
                          <CardTitle className="text-2xl">Welcome back {user?.name || 'User'}!</CardTitle>
                          <CardDescription className="text-base">
                              Here's what's happening with your financial today.
                          </CardDescription>
                      </div>
                      {/* TODO: create new task */}
                      <Button className="bg-chart-2 text-white capitalize"
                          onClick={onCreateTransaction}

                      >
                          <Plus />add transaction

                      </Button>
                  </div>
              </CardHeader>

              <CardContent className="p-6">
              </CardContent >
          </Card>

    </div>
    
  )
}

export default DashboardWelcome
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react"

// API function to create a todo
async function createTodo(newTask) {
  const response = await fetch('http://localhost:3000/Api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newTask),
  });
  if (!response.ok) throw new Error('Failed to create todo');
  return response.json();
}

const TaskManager = () => {

  const [task, setTask] = useState('')
  const queryClient = useQueryClient()

  const { data, isLoading, error } = useQuery({
    queryKey: ['/Api/tasks'],
    queryFn: async () => {
      const response = await fetch('http://localhost:3000/Api/tasks')
      if (!response.ok) {
        throw new Error('failure to create task !')
      } return response.json();
    }
  })

  const mutation = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/Api/tasks'] })
    }
  })

  const handleAdd = () => {
    mutation.mutate({ title: task, completed: false })
  }

  if (isLoading) return <h2>Loading......</h2>
  if (error) return <p>{error.message}</p>

  return (
    <div>
      <h2>task manager</h2>
      <input type="text" placeholder='add  task'
        onChange={(e) => setTask(e.target.value)} value={task} />
      <button onClick={handleAdd}>add</button>
      <ul>
        {
          data?.map((task) => {
            return <li key={task._id}>{task.title}</li>
          })
        }
      </ul>
    </div>
  )
}

export default TaskManager
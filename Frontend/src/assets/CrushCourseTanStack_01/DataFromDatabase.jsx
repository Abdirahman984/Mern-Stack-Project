import { useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"; 
const DataFromDatabase = () => {

    const { data, isLoading, error } = useQuery({
        queryKey: ['/Api/users'],
        queryFn: async () => {
            const response = await fetch('http://localhost:3000/Api/users');
            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }
            return response.json();
        }

    })

    if (isLoading) return <h2>loading ......</h2>;

    if (error) return <p>error {error.message}</p>

    return (
        <div className="text">
           
            <h2 className="">reading data from data base</h2>
            <ul>
                {
                    data.map((user) => {
                        return <li>{user.name}</li>
                    })
                }
            </ul>
            <Button variant="destructive">save task</Button>
        </div>
    )
}

export default DataFromDatabase 
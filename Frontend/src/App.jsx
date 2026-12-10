import Login from "../Pages/Auth/Login"
import Register from "..//Pages/Auth/Register"
import Dashboard from "../Pages/Dashboard/Dashboard"
import { Navigate, Route, Routes } from "react-router"
import ProtectPage from "./components/Auth/ProtectPage"


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />

        {/* must be protected dashboard page */}
        <Route path="/Dashboard" element={<ProtectPage><Dashboard /></ProtectPage>} />

        <Route path="/Login" element={<Navigate to={'/Login'} />} />

      </Routes>
    </div>
  )
}

export default App

























// import { useQuery } from "@tanstack/react-query"
// import Tasks from "./assets/Tasks"



// const App = () => {
//   const { data, isLoading, error } = useQuery({
//     queryKey: ['/Api/tasks'],
//     queryFn: () => fetch('http://localhost:3000/Api/tasks')
//       .then(res => res.json())
//   })

//   if (isLoading) return <h2>is loading ....</h2>
//   if (error) return <h2> error  ....</h2>



//   return (

//     <div>
//       <Tasks />
//       {data.map((task) => <h2>{task.title}</h2>)}

//     </div>

//   )
// }

// export default App
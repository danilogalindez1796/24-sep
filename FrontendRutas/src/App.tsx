import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./Login"
import Register from "./Register"
import Dashboard from "./Dashboard"
import { useAuth } from "./AuthContext"
export default function App() {
  const {activo} = useAuth()

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}></Route>
      <Route path="/register" element={<Register/>}></Route>
      <Route path="/dashboard" element={activo?<Dashboard/>:<Login/>}></Route>
    </Routes>
    </BrowserRouter>   
  )
}

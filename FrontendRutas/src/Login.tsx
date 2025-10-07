import type React from "react";
import { useState } from "react";
import { useAuth } from "./AuthContext";

const Login :React.FC=()=>{
    const [email, setEmail]=useState("")
    const [password, setPassword]=useState("")
    const {login}=useAuth()

    const enviar= async(e:React.FormEvent)=>{
        e.preventDefault 
    }
    return(
        <div>
            <form onSubmit={enviar}>
                <input placeholder="cooreo" onChange={(e)=>setEmail(e.target.value)}></input>
                <input placeholder="contraseña" onChange={(e)=>setPassword(e.target.value)}></input>
                <input type="submit"></input>
            </form>
        </div>
    )
}
export default Login
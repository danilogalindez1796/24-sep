import { createContext, useContext, useState } from "react"

interface AuthContextType {
  user: any
  token: string
  activo: boolean
  login: (email: string, password: string)
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const api = import.meta.env.URL;
  const [mensaje, setMensaje] = useState(null)
  const [user, setUser] = useState(null)
  const [token, setToken] = useState("")
  const activo = false

  const login = async (email: string, password: string) => {
    const rest = await fetch(api + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })
    console.log(rest)
    const data = await rest.json()
    setMensaje(data.mensaje)
    setUser(data.user)
    setToken(data.token)
  }

  return (
    <AuthContext.Provider value={{ user, token, activo, login }}>
      {children}
    </AuthContext.Provider>
  )
}
export const useAuth=()=>useContext(AuthContext)
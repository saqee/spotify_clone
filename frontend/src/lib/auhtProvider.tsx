import { useAuth } from "@clerk/clerk-react"
import { useEffect, useState } from "react"
import axiosInstance from "../lib/axios"
import { Loader } from "lucide-react"
import { useAuthStore } from "@/store/useAuthStore"
const updateApi = (token: string | null) => {
  if (token) {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`
  } else {
    delete axiosInstance.defaults.headers.common["Authorization"]
  }
}

const AuhtProvider = ({ children }: { children: React.ReactNode }) => {
  const { getToken, userId } = useAuth()
  const [loading, setLoading] = useState(false)
  const { checkAdminStatus } = useAuthStore()
  useEffect(() => {
    setLoading(true)
    const initAuth = async () => {
      const token = await getToken()
      updateApi(token)
      if (token) {
        await checkAdminStatus()
      }
      setLoading(false)
    }
    initAuth()
  }, [getToken])
  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <Loader className="w-8 h-8 " />
      </div>
    )
  }
  return <div>{children}</div>
}

export default AuhtProvider

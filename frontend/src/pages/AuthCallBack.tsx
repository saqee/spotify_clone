import React, { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Loader } from "lucide-react"
import { useUser } from "@clerk/clerk-react"
import axiosInstance from "../lib/axios"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const AuthCallBack = () => {
  const { isLoaded, user } = useUser()
  const syncAttempt = useRef(false)
  const navigate = useNavigate()
  useEffect(() => {
    const syncUser = async () => {
      if (!isLoaded || !user || syncAttempt.current) {
        return
      }
      syncAttempt.current = true
      await axiosInstance.post("/auth/callback", {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        imageUrl: user.imageUrl,
      })

      navigate("/")
    }
    syncUser()
  }, [isLoaded, user, navigate])
  return (
    <div className="h-screen w-full bg-black flex items-center justify-center">
      <Card className="w-[90%] w-md flex bg-zinc-900  border-zinc-200">
        <CardContent className="flex flex-col items-center gap-4 pt-6">
          <Loader className="size-6 text-emerald-500 animate-spin"></Loader>
          <h3 className="text-zinc-400 text-4xl font-bold">Logging you in</h3>
          <p className="text-zinc-400 text-sm">Redirecting....</p>
        </CardContent>
      </Card>
    </div>
  )
}

export default AuthCallBack

import instance from "@/lib/axios"

import { create } from "zustand"

interface User {
  isLoading: boolean
  isAdmin: boolean
  checkAdminStatus: () => Promise<void>
  reset: () => void
}

export const useAuthStore = create<User>((set) => ({
  isLoading: false,
  isAdmin: false,
  checkAdminStatus: async () => {
    try {
      set({ isLoading: true })
      const res = await instance.get("/admin/check")
      set({ isAdmin: res.data.admin })
    } catch (error) {
      console.log(error)
    } finally {
      set({ isLoading: false })
    }
  },
  reset: () => {
    set({ isAdmin: false, isLoading: false })
  },
}))

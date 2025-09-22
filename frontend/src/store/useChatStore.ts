import instance from "@/lib/axios"
import type { Album, Song } from "@/types"
import { create } from "zustand"

interface ChatStore {
  users: any[]
  isLoading: boolean
  fetchUsers: () => Promise<void>
}

export const useChatStore = create<ChatStore>((set, get) => ({
  users: [],
  isLoading: false,
  fetchUsers: async () => {
    try {
      set({ isLoading: true })
      const res = await instance.get("/users")
      set({ users: res.data })
    } catch (error) {
      console.log(error)
    } finally {
      set({ isLoading: false })
    }
  },
}))

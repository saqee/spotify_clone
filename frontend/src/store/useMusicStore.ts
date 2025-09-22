import instance from "@/lib/axios"
import type { Album, Song, Stats } from "@/types"
import { create } from "zustand"

interface MusicStore {
  songs: Song[]
  albums: Album[]
  isLoading: boolean
  currentAlbum: Album | null
  stats: Stats
  madeForYouSongs: Song[]
  trendingSongs: Song[]
  featuredSongs: Song[]
  fetchAlbums: () => Promise<void>
  fetchAlbumById: (id: string) => Promise<void>
  fetchFeaturedSongs: () => Promise<void>
  fetchMadeForYouSongs: () => Promise<void>
  fetchTrendingSongs: () => Promise<void>
  fetchStats: () => Promise<void>
  fetchSongs: () => Promise<void>
}

export const useMusicStore = create<MusicStore>((set, get) => ({
  albums: [],
  songs: [],
  madeForYouSongs: [],
  trendingSongs: [],
  featuredSongs: [],
  isLoading: false,
  currentAlbum: null,
  stats: {
    totalSongs: 0,
    totalAlbums: 0,
    totalUsers: 0,
    totalArtists: 0,
  },
  fetchAlbums: async () => {
    set({ isLoading: true })
    try {
      const res = await instance.get("/albums")
      set({ albums: res.data })
    } catch (error) {
      console.log(error)
    } finally {
      set({ isLoading: false })
    }
  },
  fetchAlbumById: async (id) => {
    set({ isLoading: true })
    try {
      const res = await instance.get(`/albums/${id}`)
      set({ currentAlbum: res.data })
    } catch (error) {
      console.log(error)
    } finally {
      set({ isLoading: false })
    }
  },
  fetchFeaturedSongs: async () => {
    try {
      set({ isLoading: true })
      const res = await instance.get("/songs/featured")
      console.log(1, res)

      set({ featuredSongs: res.data })
    } catch (error) {
      console.log(error)
    } finally {
      set({ isLoading: false })
    }
  },
  fetchMadeForYouSongs: async () => {
    try {
      set({ isLoading: true })
      const res = await instance.get("/songs/made-for-you")
      set({ madeForYouSongs: res.data })
    } catch (error) {
      console.log(error)
    } finally {
      set({ isLoading: false })
    }
  },
  fetchTrendingSongs: async () => {
    try {
      set({ isLoading: true })
      const res = await instance.get("/songs/trending")
      set({ trendingSongs: res.data })
    } catch (error) {
      console.log(error)
    } finally {
      set({ isLoading: false })
    }
  },
  fetchStats: async () => {
    try {
      set({ isLoading: true })
      const res = await instance.get("/stats")
      set({
        stats: res.data,
      })
    } catch (error) {
      console.log(error)
    } finally {
      set({ isLoading: false })
    }
  },
  fetchSongs: async () => {
    try {
      set({ isLoading: true })
      const res = await instance.get("/songs")
      set({ songs: res.data })
    } catch (error) {
      console.log(error)
    } finally {
      set({ isLoading: false })
    }
  },
}))

import instance from "@/lib/axios"
import type { Song } from "@/types"
import { create } from "zustand"

interface PlayStore {
  currentSong: Song | null
  isPlaying: boolean
  queue: Song[]
  currentIndex: number

  initializeQueue: (songs: Song[]) => void
  setCurrentSongs: (songs: Song | null) => void
  playAlbum: (songs: Song[], startIndex?: number) => void
  togglePlay: () => void
  playNext: () => void
  playPrevious: () => void
}

export const usePlayStore = create<PlayStore>((set, get) => ({
  currentSong: null,
  isPlaying: false,
  queue: [],
  currentIndex: -1,
  initializeQueue: (songs: Song[]) => {
    set({
      queue: songs,
      currentIndex: get().currentIndex == -1 ? 0 : get().currentIndex,
      currentSong: get().currentSong || songs[0],
    })
  },
  playAlbum: (songs: Song[], startIndex = 0) => {
    if (songs.length === 0) {
      return
    }
    const song = songs[startIndex]
    set({
      queue: songs,
      currentIndex: startIndex,
      currentSong: song,
      isPlaying: true,
    })
  },
  setCurrentSongs: (song: Song | null) => {
    if (!song) return
    const songIndex = get().queue.findIndex((s) => s._id === song._id)
    set({
      currentIndex: songIndex !== -1 ? songIndex : get().currentIndex,
      isPlaying: true,
      currentSong: song,
    })
  },
  togglePlay: () => {
    const willStartPlaying = !get().isPlaying
    set({ isPlaying: willStartPlaying })
  },
  playNext: () => {
    const { currentIndex, queue } = get()
    const nextIndex = currentIndex + 1
    if (nextIndex < queue.length) {
      const nextSong = queue[nextIndex]
      set({
        currentSong: nextSong,
        currentIndex: nextIndex,
        isPlaying: true,
      })
    } else {
      set({ isPlaying: false })
    }
  },
  playPrevious: () => {
    const { currentIndex, queue } = get()
    const prevIndex = currentIndex - 1
    if (prevIndex >= 0) {
      const prevSong = queue[prevIndex]
      set({
        currentSong: prevSong,
        currentIndex: prevIndex,
        isPlaying: true,
      })
    }
  },
}))

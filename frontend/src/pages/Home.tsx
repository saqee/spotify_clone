/* eslint-disable @typescript-eslint/no-unused-vars */
import Topbar from "@/components/Topbar"
import { useMusicStore } from "@/store/useMusicStore"
import React, { useEffect } from "react"
import Featured from "./Featured"
import { ScrollArea } from "@/components/ui/scroll-area"
import SectionGrid from "@/components/SectionGrid"
import { usePlayStore } from "@/store/usePlayStore"

const Home = () => {
  const { initializeQueue } = usePlayStore()
  const {
    madeForYouSongs,
    trendingSongs,
    featuredSongs,
    fetchFeaturedSongs,
    fetchMadeForYouSongs,
    fetchTrendingSongs,
    isLoading,
  } = useMusicStore()
  useEffect(() => {
    fetchFeaturedSongs()
    fetchMadeForYouSongs()
    fetchTrendingSongs()
  }, [fetchFeaturedSongs, fetchMadeForYouSongs, fetchTrendingSongs])

  useEffect(() => {
    initializeQueue([...madeForYouSongs, ...trendingSongs, ...featuredSongs])
  }, [])
  console.log(madeForYouSongs, trendingSongs, featuredSongs)

  return (
    <div className="rounded-md overflow-hidden bg-gradient-to-b from-zinc-800 to-zinc-900">
      <Topbar />
      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="p-4 sm:p-6">
          <h1 className="text-2xl font-bold mb-6">Good Afternoon</h1>

          <Featured />

          <div className="space-y-8">
            <SectionGrid
              title="Made For Your"
              songs={madeForYouSongs}
              isLoading={isLoading}
            />
            <SectionGrid
              title="Trending"
              songs={trendingSongs}
              isLoading={isLoading}
            />
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}

export default Home

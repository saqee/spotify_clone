import AlbumsTabContent from "@/components/AlbumsTabContent"
import DashboardStats from "@/components/DashboardStats"
import Header from "@/components/Header"
import SongsTabContent from "@/components/SongsTabContent"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuthStore } from "@/store/useAuthStore"
import { useMusicStore } from "@/store/useMusicStore"
import { Album, Music } from "lucide-react"
import { useEffect } from "react"

const AdminPage = () => {
  const { isAdmin, isLoading } = useAuthStore()
  const { fetchStats, fetchAlbums, fetchSongs } = useMusicStore()

  useEffect(() => {
    fetchStats()
    fetchAlbums()
    fetchSongs()
  }, [fetchStats, fetchAlbums, fetchSongs])
  return (
    <div
      className="min-h-screen bg-gradient-to-b from-zinc-900 via-zinc-900
   to-black text-zinc-100 p-8"
    >
      <Header />
      <DashboardStats />
      <Tabs defaultValue="songs" className="space-y-6">
        <TabsList className="p-1 bg-zinc-800/50">
          <TabsTrigger
            value="songs"
            className="data-[state-active]:bg-zinc-700"
          >
            <Music />
            Songs
          </TabsTrigger>
          <TabsTrigger
            value="albums"
            className="data-[state-active]:bg-zinc-700"
          >
            <Album />
            Albums
          </TabsTrigger>
        </TabsList>
        <TabsContent value="songs">
          <SongsTabContent />
        </TabsContent>
        <TabsContent value="albums">
          <AlbumsTabContent />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default AdminPage

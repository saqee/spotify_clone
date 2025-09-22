import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SignedIn } from "@clerk/clerk-react"
import { Home, Library, MessageCircle } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import React, { useEffect } from "react"
import { Link } from "react-router-dom"
import PlayListSkeleton from "@/components/PlayListSkeleton"
import { useMusicStore } from "@/store/useMusicStore"

const LeftSideBar = () => {
  const isloading = false
  const { songs, albums, fetchAlbums, isLoading } = useMusicStore()

  useEffect(() => {
    fetchAlbums()
  }, [])
  return (
    <div className="h-full flex flex-col gap-2">
      <div className="rounded-lg bg-zinc-900 p-4">
        <div className="space-y-2">
          <Link
            to="/"
            className={cn(
              buttonVariants({
                variant: "ghost",
                className: "w-full justify-start text-white hover:bg-zinc-800",
              })
            )}
          >
            <Home className="size-4 mr-2" />
            <span className="hidden md:inline">Message</span>
          </Link>
          <SignedIn>
            <Link
              to="/chat"
              className={cn(
                buttonVariants({
                  variant: "ghost",
                  className:
                    "w-full justify-start text-white hover:bg-zinc-800",
                })
              )}
            >
              <MessageCircle className="size-4 mr-2" />
              <span className="hidden md:inline">Message</span>
            </Link>
          </SignedIn>
        </div>
      </div>
      <div className="flex-1 rounded-lg bg-zinc-900 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-white px-2">
            <Library className="size-4 mr-2" />
            <span>Playlists</span>
          </div>
        </div>

        <ScrollArea className="h-[calc(100vh-300px)]">
          <div className="space-y-2">
            {isloading ? (
              <PlayListSkeleton />
            ) : (
              <>
                {albums.map((album) => (
                  <Link
                    to={`/albums/${album._id}`}
                    key={album._id}
                    className="p-2 rounded-md flex items-center gap-3 group cursor-pointer"
                  >
                    <img
                      src={album.imageUrl}
                      className="size-12 object-cover flex-shrink-0"
                      alt=""
                    />
                    <div className="flex-1 md:block min-w-0">
                      <p className="font-medium truncate">{album.title}</p>
                      <p className="text-sm text-zinc-400 truncate">
                        {album.artist}
                      </p>
                    </div>
                  </Link>
                ))}
              </>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}

export default LeftSideBar

import PlayButton from "@/components/PlayButton"
import { useMusicStore } from "@/store/useMusicStore"

const Featured = () => {
  const { featuredSongs, isLoading } = useMusicStore()
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {featuredSongs.map((song) => (
        <div
          key={song._id}
          className="flex items-center bg-zinc-800/50 rounded-md overflow-hidden hover:bg-zinc-700/50 group cursor-pointer transition-colors relative"
        >
          <img
            src={song.imageUrl}
            alt=""
            className="w-16 h-16 sm:w-20 sm:h-20 object-cover flex shrink-0"
          />
          <div className="flex-1 p-4">
            <p className="font-medium truncate">{song.title}</p>
            <p className="text-sm to-zinc-400 truncate">{song.artist}</p>
            <p>{song.title}</p>
          </div>
          <PlayButton song={song} />
        </div>
      ))}
    </div>
  )
}

export default Featured

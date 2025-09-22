import express from "express"
import Song from "../models/songModel.js"
import Album from "../models/albumModel.js"
import User from "../models/userModel.js"
import { protectRoute, requireAdmin } from "../middleware/authMiddleware.js"
const router = express.Router()

router.get("/", protectRoute, requireAdmin, requireAdmin, async (req, res) => {
  try {
    /* const totalSongs=await Song.countDocuments()
    const totalUsers=await User.countDocuments()
    const totalAlbums=await Album.countDocuments() */
    const [totalSongs, totalUsers, totalAlbums, uniqueArtists] =
      await Promise.all([
        Song.countDocuments(),
        User.countDocuments(),
        Album.countDocuments(),
        Song.aggregate([
          {
            $unionWith: {
              coll: "albums",
              pipeline: [],
            },
          },
          {
            $group: {
              _id: "$artist",
            },
          },
          {
            $count: "count",
          },
        ]),
      ])
    res.status(200).json({
      totalAlbums,
      totalSongs,
      totalUsers,
      totalArtists: uniqueArtists[0]?.count || 0,
    })
  } catch (error) {}
})
export default router

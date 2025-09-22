import mongoose from "mongoose"

const AlbumSchema = new mongoose.Schema(
  {
    title: {
      type: String,
    },
    artist: {
      type: String,
    },
    imageUrl: {
      type: String,
    },
    releaseYear: {
      type: Number,
    },
    songs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Song",
      },
    ],
  },
  { timestamps: true }
)

const Album = mongoose.model("Album", AlbumSchema)

export default Album

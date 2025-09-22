import Song from "../models/songModel.js"
import Album from "../models/albumModel.js"
import cloudinary from "../config/cloudinary.js"
const uploadToCloud = async (file) => {
  try {
    const result = await cloudinary.uploader.upload(file.tempFilePath, {
      resource_type: "auto",
    })
    return result.secure_url
  } catch (error) {
    console.log("cloudinary error", error)
  }
}

export const createSong = async (req, res) => {
  try {
    if (!req.files || !req.files.imageFile) {
      return res.status(400).send("All fields are required")
    }
    const { title, artist, albumId, duration } = req.body
    const audioFile = req.files.audioFile
    const imageFile = req.files.imageFile
    const audioUrl = await uploadToCloud(audioFile)
    const imageUrl = await uploadToCloud(imageFile)
    const song = new Song({
      title,
      artist,
      albumId: albumId || null,
      duration,
      audioUrl,
      imageUrl,
    })
    await song.save()
    if (albumId) {
      await Album.findByIdAndUpdate(albumId, {
        $push: { songs: song._id },
      })
    }
    res.status(201).json(song)
  } catch (error) {
    console.error(error)
    res.status(500).send("Server error")
  }
}

export const deleteSong = async (req, res) => {
  try {
    const { id } = req.params
    const song = await Song.findById(id)
    if (song.albumId) {
      await Album.findByIdAndUpdate(song.albumId, {
        $pull: { songs: song._id },
      })
    }
    await Song.findByIdAndDelete(id)
    res.status(200).send("Song deleted successfully")
  } catch (error) {
    console.error(error)
    res.status(500).send("Server error")
  }
}

export const createAlbum = async (req, res) => {
  try {
    const { title, artist, releaseYear } = req.body
    const imageUrl = await uploadToCloud(req.files.imageFile)
    const album = new Album({
      title,
      artist,
      releaseYear,
      imageUrl,
    })
    await album.save()
    res.status(201).json(album)
  } catch (error) {}
}
export const deleteAlbum = async (req, res) => {
  try {
    const { id } = req.params
    const album = await Album.findById(id)
    await Song.deleteMany({ albumId: id })
    await Album.findByIdAndDelete(id)
    res.status(200).send("Album and associated songs deleted successfully")
  } catch (error) {
    console.error(error)
    res.status(500).send("Server error")
  }
}

export const checkAdmin = async (req, res) => {
  res.status(200).json({ admin: true })
}

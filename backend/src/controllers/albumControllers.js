import Album from "../models/albumModel.js"
export const getAllAlbums = async (req, res) => {
  try {
    const album = await Album.find({})
    return res.status(200).json(album)
  } catch (error) {
    console.log(error)
  }
}

export const getAllAlbumById = async (req, res) => {
  try {
    const { albumId } = req.params
    const album = await Album.findById(albumId).populate("songs")
    return res.status(200).json(album)
  } catch (error) {
    console.log(error)
  }
}

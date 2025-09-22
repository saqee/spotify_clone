import express from "express"
import {
  getAllAlbums,
  getAllAlbumById,
} from "../controllers/albumControllers.js"
const router = express.Router()

router.get("/", getAllAlbums)
router.get("/:albumId", getAllAlbumById)
export default router

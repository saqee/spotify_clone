import express from "express"
import {
  createSong,
  deleteSong,
  createAlbum,
  deleteAlbum,
  checkAdmin,
} from "../controllers/adminControllers.js"
import { protectRoute, requireAdmin } from "../middleware/authMiddleware.js"
const router = express.Router()

router.use(protectRoute, requireAdmin)

router.get("/check", checkAdmin)
router.post("/songs", createSong)
router.delete("/songs/:id", deleteSong)
router.post("/albums", createAlbum)
router.delete("/albums/:id", deleteAlbum)

export default router

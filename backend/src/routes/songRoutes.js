import express from "express"
import {
  getAllSongs,
  getSongById,
  getFeaturedSongs,
  getTrendingSongs,
  getMadeForYouSongs,
} from "../controllers/songControllers.js"
import { protectRoute, requireAdmin } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/", protectRoute, requireAdmin, getAllSongs)
router.get("/featured", getFeaturedSongs)
router.get("/trending", getTrendingSongs)
router.get("/made-for-you", getMadeForYouSongs)
router.get("/:songId", getSongById)
export default router

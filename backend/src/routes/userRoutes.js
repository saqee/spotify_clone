import express from "express"
import { protectRoute } from "../middleware/authMiddleware.js"
import { getAllUsers } from "../controllers/userControllers.js"
const router = express.Router()

router.get("/", protectRoute, getAllUsers)

export default router

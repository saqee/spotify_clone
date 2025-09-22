import express from "express"
import { authCallBack } from "../controllers/authControllers.js"
const router = express.Router()

router.post("/callback", authCallBack)

export default router

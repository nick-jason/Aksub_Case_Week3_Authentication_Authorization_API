import express from 'express'
import newsRoutes from "./news.routes.js"
import userRoutes from "./users.routes.js"

const router = express.Router()

router.use("/news", newsRoutes)
router.use("/user", userRoutes)

export default router
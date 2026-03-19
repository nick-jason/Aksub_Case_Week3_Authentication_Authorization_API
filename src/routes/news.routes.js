import express from 'express'
import { upload } from '../../middleware/upload.middleware.js'
import NewsController from "../controller/news.controller.js"
import { authenticateToken } from '../../middleware/auth/authenticateToken.js'
import { authorize } from '../../middleware/auth/permission.js'

const router = express.Router()

router.get("/upload", (req, res) => {
    res.render("../views/upload")
})
router.post("/upload", upload.single("thumbnail"), (req, res) => {
    res.send("Image Upload")
})
router.get("/", NewsController.getAllNews)
router.get("/:search", NewsController.getOneNews)
router.post("/", authenticateToken, authorize("admin", "writer"), NewsController.createNews)
router.put("/:id", authenticateToken, authorize("editor"), NewsController.publishNews)
router.put("/edit/:id", authenticateToken, authorize("writer", "admin"), NewsController.updateNews)
router.delete("/:id", authenticateToken, authorize("admin", "editor", "writer"), NewsController.deleteNews)

export default router
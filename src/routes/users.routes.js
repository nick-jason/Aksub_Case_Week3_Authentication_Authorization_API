import express from 'express'
import UserController from "../controller/users.controller.js"
import { authenticateToken } from '../../middleware/auth/authenticateToken.js'
import { authorize } from '../../middleware/auth/permission.js'
import { rateLimiter } from '../../middleware/rateLimiter.js'

const router = express.Router()

router.get("/", authenticateToken, UserController.getUser)
router.post("/register", rateLimiter, UserController.registerUser)
router.post("/login", rateLimiter, UserController.loginUser)
router.post("/token", UserController.token)
router.post("/logout", authenticateToken, UserController.logoutUser)
router.put("/update", authenticateToken, authorize("admin"), UserController.AssignUserRole)

export default router
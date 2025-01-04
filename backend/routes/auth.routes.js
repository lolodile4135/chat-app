import express from "express"
import { loginUser,SignupUser,logoutuser } from "../controllers/auth.controllers.js"
const router=express.Router()

router.post('/signup',SignupUser)
router.post('/login',loginUser)

router.post('/logout',logoutuser)







export default router
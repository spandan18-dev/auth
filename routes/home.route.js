import express from 'express'
const router = express.Router()
import home from '../controllers/home.control.js'

router.get('/',home)

export default router
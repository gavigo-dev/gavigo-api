import express from 'express'
import * as controller from './app.controller'

const router = express.Router()

router.get('/db', controller.checkDB)

export default router

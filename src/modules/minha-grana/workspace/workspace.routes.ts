import express from 'express'
import * as controller from './workspace.controller'
import { requireAuth } from '@/shared/middlewares/auth.middleware'

const router = express.Router()

router.get('/', requireAuth, controller.find)

router.get('/findById/:id', requireAuth, controller.findById)

router.get('/findByUserId/:id', requireAuth, controller.findByUserId)

router.post('/create', requireAuth, controller.create)

router.put('/update/:id', requireAuth, controller.update)

router.delete('/delete/:id', requireAuth, controller.deleteWorkspace)

export default router

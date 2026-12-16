import express from 'express'
import * as controller from './simple-chat.controller'

const router = express.Router()

// Chat CRUD
router.get('/', controller.find)
router.post('/', controller.create)
router.get('/:code', controller.findByCode)
router.put('/:code', controller.update)
router.delete('/:code', controller.deleteChat)

// Messages are append-only and scoped to their chat.
router.get('/:code/messages', controller.findMessages)
router.post('/:code/messages', controller.createMessage)

export default router

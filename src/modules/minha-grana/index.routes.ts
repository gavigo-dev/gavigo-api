import express from 'express'
import workspaceRouter from './workspace/workspace.routes'
import planRouter from './plan/plan.routes'
import transactionRouter from './transaction/transaction.routes'

const router = express.Router()

router.use('/workspace', workspaceRouter)

router.use('/plan', planRouter)

router.use('/transaction', transactionRouter)

export default router

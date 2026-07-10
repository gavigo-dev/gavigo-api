import express from 'express'
import transactionRouter from './transaction/transaction.routes'

const router = express.Router()

router.use('/transaction', transactionRouter)

export default router

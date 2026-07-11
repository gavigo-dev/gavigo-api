import path from 'path'
import express from 'express'

import authRouter from '@/core/auth/router'
import usersApi from '@/core/auth/user/router'

const router = express.Router()

router.get('/', (_req, res) => {
    res.sendFile(path.join(process.cwd(), 'public', 'index.html'))
})

router.use('/auth', authRouter)

router.use('/users-api', usersApi)

export default router

import responseHandler from '@/core/responseHandler'
import * as service from './service'
import { z } from 'zod'

export const find = responseHandler(async ({ req }) => {
    const data = await service.find()
    return { data }
})

export const findById = responseHandler(async ({ req }) => {
    const { id } = z
        .object({
            id: z.string()
        })
        .parse(req.params)
    const data = await service.findById(id)
    return { data }
})

export const findByEmail = responseHandler(async ({ req }) => {
    const { email } = z
        .object({
            email: z.string()
        })
        .parse(req.body)

    const data = await service.findByEmail(email)
    return { data }
})

export const update = responseHandler(async ({ req }) => {
    const { id } = z
        .object({
            id: z.string()
        })
        .parse(req.params)
    const user = z
        .object({
            email: z.string().email().optional(),
            name: z.string().optional(),
            phone: z.string().optional(),
            nickname: z.string().optional()
        })
        .parse(req.body)
    await service.updateUser(id, user)
})

export const deleteUser = responseHandler(async ({ req }) => {
    const { id } = z
        .object({
            id: z.string()
        })
        .parse(req.params)
    await service.deleteUser(id, req.user?._id)
})

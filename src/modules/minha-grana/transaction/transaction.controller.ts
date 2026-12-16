import { responseHandler } from '@/shared/handlers/response-handler'
import { parseQueryOptions } from '@/shared/utils/query-parser'
import {
    TransactionFindByIdSchema,
    TransactionUpdateSchema,
    TransactionCreateSchema
} from './transaction.schema'
import * as service from './transaction.service'

export const create = responseHandler(async ({ req }) => {
    const transaction = TransactionCreateSchema.parse(req.body)
    const userId = req.user!._id.toString()
    const data = await service.createTransaction(transaction, userId)
    return { data }
})

export const find = responseHandler(async ({ req }) => {
    const query = parseQueryOptions(req.query)
    const workspaceId = String(req.query.workspaceId || '')
    const userId = req.user!._id.toString()
    const data = await service.findTransactions(query, workspaceId, userId)
    return { data }
})

export const findById = responseHandler(async ({ req }) => {
    const { id } = TransactionFindByIdSchema.parse(req.params)
    const workspaceId = String(req.query.workspaceId || '')
    const userId = req.user!._id.toString()
    const data = await service.findById(id, workspaceId, userId)
    return { data }
})

export const update = responseHandler(async ({ req }) => {
    const { id } = TransactionFindByIdSchema.parse(req.params)
    const transaction = TransactionUpdateSchema.parse(req.body)
    const workspaceId = String(
        req.body.workspaceId || req.query.workspaceId || ''
    )
    const userId = req.user!._id.toString()
    await service.updateTransaction(id, transaction, workspaceId, userId)
})

export const deleteTransaction = responseHandler(async ({ req }) => {
    const { id } = TransactionFindByIdSchema.parse(req.params)
    const workspaceId = String(req.query.workspaceId || '')
    const userId = req.user!._id.toString()
    await service.deleteTransaction(id, workspaceId, userId)
})

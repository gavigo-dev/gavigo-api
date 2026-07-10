import { responseHandler } from '@/shared/handlers/ResponseHandler'
import { parseQueryOptions } from '@/shared/utils/queryParser'
import {
    TransactionFindByIdSchema,
    TransactionUpdateSchema,
    TransactionCreateSchema,
} from './transaction.schema'
import * as service from './transaction.service'

export const create = responseHandler(async ({ req }) => {
    const transaction = TransactionCreateSchema.parse(req.body)
    const data = await service.createTransaction(transaction)
    return { data }
})

export const find = responseHandler(async ({ req }) => {
    const query = parseQueryOptions(req.query)
    const data = await service.findTransactions(query)
    return { data }
})

export const findById = responseHandler(async ({ req }) => {
    const { id } = TransactionFindByIdSchema.parse(req.params)
    const data = await service.findById(id)
    return { data }
})


export const update = responseHandler(async ({ req }) => {
    const { id } = TransactionFindByIdSchema.parse(req.params)
    const transaction = TransactionUpdateSchema.parse(req.body)
    await service.updateTransaction(id, transaction)
})

export const deleteTransaction = responseHandler(async ({ req }) => {
    const { id } = TransactionFindByIdSchema.parse(req.params)
    await service.deleteTransaction(id, req.user?.id)
})

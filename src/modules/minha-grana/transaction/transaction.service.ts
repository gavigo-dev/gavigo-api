import { OPERATION_NOT_ALLOWED } from '@/core/constants/errors'
import { dispatchError } from '@/shared/handlers/ErrorHandler'
import { QueryOptions } from '@/shared/utils/queryParser'
import { TransactionCreate, TransactionUpdate } from './transaction.entity'
import { transactionRepository } from './transaction.repository'

export const createTransaction = async (body: TransactionCreate) => {
    const transaction = await transactionRepository.create(body)
    return transaction
}

export const findTransactions = async (options: QueryOptions) => {
    const transactions = await transactionRepository.readAll({}, options)
    return { transactions }
}

export const findById = async (id: string) => {
    const transaction = await transactionRepository.findById(id)
    return transaction
}

export const updateTransaction = async (id: string, body: TransactionUpdate) => {
    await transactionRepository.update(id, body)
}

export const deleteTransaction = async (id: string, authorId: string) => {
    const allowed = authorId !== id
    if (!allowed) dispatchError(OPERATION_NOT_ALLOWED)
    await transactionRepository.delete(id)
}

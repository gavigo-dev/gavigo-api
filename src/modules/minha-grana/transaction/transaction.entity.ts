import { z } from 'zod'
import {
    TransactionCreateSchema,
    TransactionUpdateSchema
} from './transaction.schema'

export type TransactionType = 'income' | 'expense'
export type PaymentMethod = 'credit' | 'pix' | 'cash'

export interface Transaction {
    _id: string
    createdAt?: Date
    updatedAt?: Date

    workspaceId: string
    authorId: string
    planId?: string
    categoryId?: string

    transactionType: TransactionType
    paymentMethod: PaymentMethod
    name: string
    amount: number
    date: string
}

export interface TransactionDTO {
    _id: string
    createdAt?: Date
    updatedAt?: Date

    workspaceId: string
    authorId: string
    planId?: string
    categoryId?: string

    transactionType: TransactionType
    paymentMethod: PaymentMethod
    name: string
    amount: number
    date: string
}

export interface TransactionCreate
    extends z.input<typeof TransactionCreateSchema> {}
export interface TransactionUpdate
    extends z.input<typeof TransactionUpdateSchema> {}

export function toTransactionDTO(transaction: Transaction): TransactionDTO {
    return {
        _id: transaction._id,
        createdAt: transaction.createdAt,
        updatedAt: transaction.updatedAt,
        workspaceId: transaction.workspaceId,
        authorId: transaction.authorId,
        planId: transaction.planId,
        categoryId: transaction.categoryId,
        transactionType: transaction.transactionType,
        paymentMethod: transaction.paymentMethod,
        name: transaction.name,
        amount: transaction.amount,
        date: transaction.date
    }
}

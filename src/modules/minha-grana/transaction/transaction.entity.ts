import { Types } from 'mongoose'

export interface Transaction {
    _id: Types.ObjectId
    workspaceId: Types.ObjectId
    planId?: Types.ObjectId
    categoryId: string
    kind: 'income' | 'expense'
    amount: number
    paymentMethodId: string
    description: string
    date: Date
    createdBy: Types.ObjectId
    createdAt: Date
    updatedAt: Date
}

export type TransactionCreate = Pick<
    Transaction,
    | 'categoryId'
    | 'kind'
    | 'amount'
    | 'paymentMethodId'
    | 'description'
    | 'date'
> & {
    workspaceId: Types.ObjectId | string
    planId?: Types.ObjectId | string
    createdBy: Types.ObjectId | string
}

export type TransactionUpdate = Partial<
    Omit<TransactionCreate, 'workspaceId' | 'createdBy'> & {
        planId?: Types.ObjectId | string
    }
>

export function toTransactionDTO(transaction: Transaction) {
    return {
        _id: transaction._id,
        workspaceId: transaction.workspaceId,
        planId: transaction.planId,
        categoryId: transaction.categoryId,
        kind: transaction.kind,
        amount: transaction.amount,
        paymentMethodId: transaction.paymentMethodId,
        description: transaction.description,
        date: transaction.date,
        createdBy: transaction.createdBy,
        createdAt: transaction.createdAt,
        updatedAt: transaction.updatedAt
    }
}

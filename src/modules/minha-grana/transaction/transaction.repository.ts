import { BaseRepository } from '@/shared/repositories/base.repository'
import TransactionModel from './transaction.model'
import {
    toTransactionDTO,
    TransactionCreate,
    TransactionUpdate
} from './transaction.entity'

class TransactionRepository extends BaseRepository<
    (typeof TransactionModel)['prototype'],
    ReturnType<typeof toTransactionDTO>,
    TransactionCreate,
    TransactionUpdate
> {
    constructor() {
        super(TransactionModel, toTransactionDTO)
    }
}

export const transactionRepository = new TransactionRepository()

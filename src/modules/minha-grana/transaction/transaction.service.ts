import { Types } from 'mongoose'
import { z } from 'zod'
import {
    ITEM_NOT_FOUND,
    OPERATION_NOT_ALLOWED
} from '@/shared/constants/errors'
import { dispatchError } from '@/shared/handlers/error-handler'
import { QueryOptions } from '@/shared/utils/query-parser'
import { Workspace } from '../workspace/workspace.entity'
import { workspaceRepository } from '../workspace/workspace.repository'
import { transactionRepository } from './transaction.repository'
import { TransactionCreate, TransactionUpdate } from './transaction.entity'
import { TransactionCreateSchema } from './transaction.schema'

const assertWorkspaceMembership = async (
    workspaceId: string,
    userId: string
) => {
    const workspace = await workspaceRepository.findById(workspaceId)
    if (!workspace) dispatchError(ITEM_NOT_FOUND)

    const member = (workspace as Workspace).members.find(
        (item) => item.userId.toString() === userId.toString()
    )
    if (!member) return dispatchError(OPERATION_NOT_ALLOWED)
    return { workspace: workspace as Workspace, member }
}

const assertCategoryAndPaymentMethod = (
    workspace: Workspace,
    categoryId: string,
    paymentMethodId: string
) => {
    if (!workspace.categories.some((category) => category.id === categoryId)) {
        dispatchError(ITEM_NOT_FOUND)
    }
    if (
        !workspace.paymentMethods.some(
            (paymentMethod) => paymentMethod.id === paymentMethodId
        )
    ) {
        dispatchError(ITEM_NOT_FOUND)
    }
}

export const createTransaction = async (
    body: z.input<typeof TransactionCreateSchema>,
    userId: string
) => {
    const { workspace, member } = await assertWorkspaceMembership(
        body.workspaceId,
        userId
    )
    if (member.role === 'viewer') return dispatchError(OPERATION_NOT_ALLOWED)
    assertCategoryAndPaymentMethod(
        workspace,
        body.categoryId,
        body.paymentMethodId
    )

    const config: TransactionCreate = {
        ...body,
        workspaceId: new Types.ObjectId(body.workspaceId),
        planId: body.planId ? new Types.ObjectId(body.planId) : undefined,
        createdBy: new Types.ObjectId(userId)
    }
    return transactionRepository.create(config)
}

export const findTransactions = async (
    options: QueryOptions,
    workspaceId: string,
    userId: string
) => {
    await assertWorkspaceMembership(workspaceId, userId)
    const transactions = await transactionRepository.readAll(
        { workspaceId },
        options
    )
    return { transactions }
}

export const findById = async (
    id: string,
    workspaceId: string,
    userId: string
) => {
    await assertWorkspaceMembership(workspaceId, userId)
    const transaction = await transactionRepository.findById(id)
    if (!transaction || transaction.workspaceId.toString() !== workspaceId) {
        return dispatchError(ITEM_NOT_FOUND)
    }
    return transaction
}

export const updateTransaction = async (
    id: string,
    body: TransactionUpdate,
    workspaceId: string,
    userId: string
) => {
    const { workspace, member } = await assertWorkspaceMembership(
        workspaceId,
        userId
    )
    if (member.role === 'viewer') return dispatchError(OPERATION_NOT_ALLOWED)

    const transaction = await transactionRepository.findById(id)
    if (!transaction || transaction.workspaceId.toString() !== workspaceId) {
        return dispatchError(ITEM_NOT_FOUND)
    }

    if (body.categoryId || body.paymentMethodId) {
        assertCategoryAndPaymentMethod(
            workspace,
            body.categoryId || transaction.categoryId,
            body.paymentMethodId || transaction.paymentMethodId
        )
    }
    await transactionRepository.update(id, body)
}

export const deleteTransaction = async (
    id: string,
    workspaceId: string,
    userId: string
) => {
    const { member } = await assertWorkspaceMembership(workspaceId, userId)
    if (member.role === 'viewer') return dispatchError(OPERATION_NOT_ALLOWED)

    const transaction = await transactionRepository.findById(id)
    if (!transaction || transaction.workspaceId.toString() !== workspaceId) {
        return dispatchError(ITEM_NOT_FOUND)
    }
    await transactionRepository.delete(id)
}

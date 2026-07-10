import { z } from 'zod'
import { PlanCreateSchema, PlanUpdateSchema } from './plan.schema'
import { PlanRepetition, TransactionType } from '../types.shared'

export interface Plan {
    _id: string
    createdAt?: Date
    updatedAt?: Date

    workspaceId: string
    authorId: string
    categoryId?: string

    transactionType: TransactionType
    period: string
    repeat?: PlanRepetition
    name: string
    dueDate?: string
    expectedAmount: number
}

export interface PlanDTO {
    _id: string
    createdAt?: Date
    updatedAt?: Date

    workspaceId: string
    authorId: string
    categoryId?: string

    transactionType: TransactionType
    period: string
    repeat?: PlanRepetition
    name: string
    dueDate?: string
    expectedAmount: number
}

export interface PlanCreate extends z.input<typeof PlanCreateSchema> {}
export interface PlanUpdate extends z.input<typeof PlanUpdateSchema> {}

export function toPlanDTO(plan: Plan): PlanDTO {
    return {
        _id: plan._id,
        workspaceId: plan.workspaceId,
        authorId: plan.authorId,
        categoryId: plan.categoryId,
        transactionType: plan.transactionType,
        period: plan.period,
        repeat: plan.repeat,
        name: plan.name,
        dueDate: plan.dueDate,
        expectedAmount: plan.expectedAmount,
        createdAt: plan.createdAt,
        updatedAt: plan.updatedAt
    }
}

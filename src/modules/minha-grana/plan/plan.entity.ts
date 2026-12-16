import { Types } from 'mongoose'

export interface Plan {
    _id: Types.ObjectId
    workspaceId: Types.ObjectId
    period: string
    categoryId: string
    kind: 'income' | 'expense'
    description: string
    expectedAmount: number
    repeat: 'none' | 'monthly' | 'yearly'
    createdBy: Types.ObjectId
    createdAt: Date
    updatedAt: Date
}

export type PlanCreate = Pick<
    Plan,
    | 'period'
    | 'categoryId'
    | 'kind'
    | 'description'
    | 'expectedAmount'
    | 'repeat'
> & {
    workspaceId: Types.ObjectId | string
    createdBy: Types.ObjectId | string
}

export type PlanUpdate = Partial<Omit<PlanCreate, 'workspaceId'>>

export function toPlanDTO(plan: Plan) {
    return {
        _id: plan._id,
        workspaceId: plan.workspaceId,
        period: plan.period,
        categoryId: plan.categoryId,
        kind: plan.kind,
        description: plan.description,
        expectedAmount: plan.expectedAmount,
        repeat: plan.repeat,
        createdBy: plan.createdBy,
        createdAt: plan.createdAt,
        updatedAt: plan.updatedAt
    }
}

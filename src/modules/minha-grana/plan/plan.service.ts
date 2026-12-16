import { Types } from 'mongoose'
import {
    ITEM_NOT_FOUND,
    OPERATION_NOT_ALLOWED
} from '@/shared/constants/errors'
import { dispatchError } from '@/shared/handlers/error-handler'
import { QueryOptions } from '@/shared/utils/query-parser'
import { workspaceRepository } from '../workspace/workspace.repository'
import { planRepository } from './plan.repository'
import { PlanCreate, PlanUpdate } from './plan.entity'

const assertWorkspaceEditor = async (workspaceId: string, userId: string) => {
    const workspace = await workspaceRepository.findById(workspaceId)
    if (!workspace) return dispatchError(ITEM_NOT_FOUND)

    const member = workspace.members.find(
        (item) => item.userId.toString() === userId
    )
    if (!member) return dispatchError(OPERATION_NOT_ALLOWED)
    if (member.role === 'viewer') return dispatchError(OPERATION_NOT_ALLOWED)

    return workspace
}

export const createPlan = async (
    body: Omit<PlanCreate, 'workspaceId' | 'createdBy'> & {
        workspaceId: string
    },
    userId: string
) => {
    const workspace = await assertWorkspaceEditor(body.workspaceId, userId)
    if (
        !workspace.categories.some(
            (category) => category.id === body.categoryId
        )
    ) {
        dispatchError(ITEM_NOT_FOUND)
    }

    return planRepository.create({
        ...body,
        workspaceId: new Types.ObjectId(body.workspaceId),
        createdBy: new Types.ObjectId(userId)
    })
}

export const findPlans = async (
    workspaceId: string,
    options: QueryOptions,
    userId: string
) => {
    await assertWorkspaceEditor(workspaceId, userId)
    const plans = await planRepository.readAll({ workspaceId }, options)
    return { plans }
}

export const findPlanById = async (
    id: string,
    workspaceId: string,
    userId: string
) => {
    await assertWorkspaceEditor(workspaceId, userId)
    const plan = await planRepository.findById(id)
    if (!plan || plan.workspaceId.toString() !== workspaceId) {
        dispatchError(ITEM_NOT_FOUND)
    }
    return plan
}

export const updatePlan = async (
    id: string,
    body: PlanUpdate,
    workspaceId: string,
    userId: string
) => {
    const workspace = await assertWorkspaceEditor(workspaceId, userId)
    const plan = await planRepository.findById(id)
    if (!plan || plan.workspaceId.toString() !== workspaceId) {
        dispatchError(ITEM_NOT_FOUND)
    }
    if (
        body.categoryId &&
        !workspace.categories.some(
            (category) => category.id === body.categoryId
        )
    ) {
        dispatchError(ITEM_NOT_FOUND)
    }
    await planRepository.update(id, body)
}

export const deletePlan = async (
    id: string,
    workspaceId: string,
    userId: string
) => {
    await assertWorkspaceEditor(workspaceId, userId)
    const plan = await planRepository.findById(id)
    if (!plan || plan.workspaceId.toString() !== workspaceId) {
        dispatchError(ITEM_NOT_FOUND)
    }
    await planRepository.delete(id)
}

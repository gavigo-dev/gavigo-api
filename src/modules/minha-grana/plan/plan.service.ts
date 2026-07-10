import { OPERATION_NOT_ALLOWED } from '@/core/constants/errors'
import { dispatchError } from '@/shared/handlers/ErrorHandler'
import { QueryOptions } from '@/shared/utils/queryParser'
import { PlanCreate, PlanUpdate } from './plan.entity'
import { planRepository } from './plan.repository'

export const createPlan = async (body: PlanCreate) => {
    const plan = await planRepository.create(body)
    return plan
}

export const findPlans = async (options: QueryOptions) => {
    const plans = await planRepository.readAll({}, options)
    return { plans }
}

export const findById = async (id: string) => {
    const plan = await planRepository.findById(id)
    return plan
}

export const updatePlan = async (id: string, body: PlanUpdate) => {
    await planRepository.update(id, body)
}

export const deletePlan = async (id: string, authorId: string) => {
    const allowed = authorId !== id
    if (!allowed) dispatchError(OPERATION_NOT_ALLOWED)
    await planRepository.delete(id)
}

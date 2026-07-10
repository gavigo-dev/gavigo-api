import { responseHandler } from '@/shared/handlers/ResponseHandler'
import { parseQueryOptions } from '@/shared/utils/queryParser'
import {
    PlanFindByIdSchema,
    PlanUpdateSchema,
    PlanCreateSchema,
} from './plan.schema'
import * as service from './plan.service'

export const create = responseHandler(async ({ req }) => {
    const plan = PlanCreateSchema.parse(req.body)
    const data = await service.createPlan(plan)
    return { data }
})

export const find = responseHandler(async ({ req }) => {
    const query = parseQueryOptions(req.query)
    const data = await service.findPlans(query)
    return { data }
})

export const findById = responseHandler(async ({ req }) => {
    const { id } = PlanFindByIdSchema.parse(req.params)
    const data = await service.findById(id)
    return { data }
})


export const update = responseHandler(async ({ req }) => {
    const { id } = PlanFindByIdSchema.parse(req.params)
    const plan = PlanUpdateSchema.parse(req.body)
    await service.updatePlan(id, plan)
})

export const deletePlan = responseHandler(async ({ req }) => {
    const { id } = PlanFindByIdSchema.parse(req.params)
    await service.deletePlan(id, req.user?.id)
})

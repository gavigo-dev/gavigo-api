import { responseHandler } from '@/shared/handlers/response-handler'
import { parseQueryOptions } from '@/shared/utils/query-parser'
import { PlanCreateSchema, PlanUpdateSchema } from './plan.schema'
import * as service from './plan.service'

const objectIdParamSchema = (id: unknown) => {
    const value = String(id || '')
    if (!/^[a-f\d]{24}$/i.test(value)) throw new Error('invalid ObjectId')
    return value
}

export const create = responseHandler(async ({ req }) => {
    const plan = PlanCreateSchema.parse(req.body)
    const userId = req.user!._id.toString()
    const data = await service.createPlan(plan, userId)
    return { data }
})

export const find = responseHandler(async ({ req }) => {
    const query = parseQueryOptions(req.query)
    const workspaceId = objectIdParamSchema(req.query.workspaceId)
    const userId = req.user!._id.toString()
    const data = await service.findPlans(workspaceId, query, userId)
    return { data }
})

export const findById = responseHandler(async ({ req }) => {
    const id = objectIdParamSchema(req.params.id)
    const workspaceId = objectIdParamSchema(req.query.workspaceId)
    const userId = req.user!._id.toString()
    const data = await service.findPlanById(id, workspaceId, userId)
    return { data }
})

export const update = responseHandler(async ({ req }) => {
    const id = objectIdParamSchema(req.params.id)
    const workspaceId = objectIdParamSchema(
        req.body.workspaceId || req.query.workspaceId
    )
    const plan = PlanUpdateSchema.parse(req.body)
    const userId = req.user!._id.toString()
    await service.updatePlan(id, plan, workspaceId, userId)
})

export const deletePlan = responseHandler(async ({ req }) => {
    const id = objectIdParamSchema(req.params.id)
    const workspaceId = objectIdParamSchema(req.query.workspaceId)
    const userId = req.user!._id.toString()
    await service.deletePlan(id, workspaceId, userId)
})

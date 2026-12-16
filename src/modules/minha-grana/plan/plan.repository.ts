import { BaseRepository } from '@/shared/repositories/base.repository'
import PlanModel from './plan.model'
import { PlanCreate, PlanUpdate, toPlanDTO } from './plan.entity'

class PlanRepository extends BaseRepository<
    (typeof PlanModel)['prototype'],
    ReturnType<typeof toPlanDTO>,
    PlanCreate,
    PlanUpdate
> {
    constructor() {
        super(PlanModel, toPlanDTO)
    }
}

export const planRepository = new PlanRepository()

import { BaseRepository } from '@/core/repositories/base.repository'
import PlanModel from './plan.model'
import { toPlanDTO, PlanCreate, PlanDTO, PlanUpdate } from './plan.entity'

class PlanRepository extends BaseRepository<
    (typeof PlanModel)['prototype'],
    PlanDTO,
    PlanCreate,
    PlanUpdate
> {
    constructor() {
        super(PlanModel, toPlanDTO)
    }
}

export const planRepository = new PlanRepository()

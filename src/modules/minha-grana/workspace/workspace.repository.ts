import { BaseRepository } from '@/shared/repositories/base.repository'
import WorkspaceModel from './workspace.model'
import {
    toWorkspaceDTO,
    WorkspaceCreate,
    WorkspaceDTO,
    WorkspaceUpdate
} from './workspace.entity'

class WorkspaceRepository extends BaseRepository<
    (typeof WorkspaceModel)['prototype'],
    WorkspaceDTO,
    WorkspaceCreate,
    WorkspaceUpdate
> {
    constructor() {
        super(WorkspaceModel, toWorkspaceDTO)
    }

    async findByUserId(userId: string) {
        return this.model.findOne({ owner: userId.toString() }).exec()
    }
}

export const workspaceRepository = new WorkspaceRepository()

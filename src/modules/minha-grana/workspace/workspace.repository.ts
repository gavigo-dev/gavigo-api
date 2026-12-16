import { BaseRepository } from '@/shared/repositories/base.repository'
import WorkspaceModel from './workspace.model'
import {
    toWorkspaceDTO,
    WorkspaceCreate,
    WorkspaceUpdate
} from './workspace.entity'

class WorkspaceRepository extends BaseRepository<
    (typeof WorkspaceModel)['prototype'],
    ReturnType<typeof toWorkspaceDTO>,
    WorkspaceCreate,
    WorkspaceUpdate
> {
    constructor() {
        super(WorkspaceModel, toWorkspaceDTO)
    }

    async findByUserId(userId: string) {
        return this.model.find({ 'members.userId': userId }).exec()
    }
}

export const workspaceRepository = new WorkspaceRepository()

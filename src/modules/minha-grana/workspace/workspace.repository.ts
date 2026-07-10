import { BaseRepository } from '@/core/repositories/base.repository'
import WorkspaceModel from './workspace.model'
import { toWorkspaceDTO, WorkspaceCreate, WorkspaceDTO, WorkspaceUpdate } from './workspace.entity'

class WorkspaceRepository extends BaseRepository<
    (typeof WorkspaceModel)['prototype'],
    WorkspaceDTO,
    WorkspaceCreate,
    WorkspaceUpdate
> {
    constructor() {
        super(WorkspaceModel, toWorkspaceDTO)
    }
}

export const workspaceRepository = new WorkspaceRepository()

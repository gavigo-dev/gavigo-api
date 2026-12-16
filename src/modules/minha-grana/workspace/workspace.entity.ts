import { Types } from 'mongoose'

export interface WorkspaceMember {
    userId: Types.ObjectId
    role: 'owner' | 'editor' | 'viewer'
}

export interface WorkspaceCategory {
    id: string
    name: string
    kind: 'income' | 'expense'
    color: string
    icon: string
}

export interface WorkspacePaymentMethod {
    id: string
    name: string
}

export interface WorkspaceSettings {
    currency: string
    initialMonth: number
}

export interface Workspace {
    _id: Types.ObjectId
    code: string
    name: string
    members: WorkspaceMember[]
    categories: WorkspaceCategory[]
    paymentMethods: WorkspacePaymentMethod[]
    settings: WorkspaceSettings
    createdAt: Date
    updatedAt: Date
}

export type WorkspaceCreate = Pick<
    Workspace,
    'name' | 'categories' | 'paymentMethods' | 'settings'
> & {
    code: string
    members: Array<
        Omit<WorkspaceMember, 'userId'> & { userId: string | Types.ObjectId }
    >
}

export type WorkspaceUpdate = Partial<Omit<WorkspaceCreate, 'code' | 'members'>>

export function toWorkspaceDTO(workspace: Workspace) {
    return {
        _id: workspace._id,
        code: workspace.code,
        name: workspace.name,
        members: workspace.members,
        categories: workspace.categories,
        paymentMethods: workspace.paymentMethods,
        settings: workspace.settings,
        createdAt: workspace.createdAt,
        updatedAt: workspace.updatedAt
    }
}

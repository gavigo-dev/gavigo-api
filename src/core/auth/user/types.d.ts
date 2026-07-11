export type UserRole = 'user' | 'admin' | 'moderator'

export interface User {
    _id: string
    email: string
    password: string
    role: UserRole
    salt?: string
    name?: string
    phone?: string
    nickname?: string
    createdAt?: Date
    updatedAt?: Date
}

export interface UserDTO extends Omit<User, 'password' | 'salt'> {}

declare global {
    namespace Express {
        interface Request {
            user?: UserDTO
        }
    }
}

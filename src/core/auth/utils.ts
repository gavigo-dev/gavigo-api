import crypto from 'crypto'
import jwt from 'jsonwebtoken'

const ACCESS_SECRET = process.env.JWT_SECRET || 'access-secret'
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'refresh-secret'

type ExpiresIn = jwt.SignOptions['expiresIn']

//========= token, jwt

export function generateAccessToken(
    payload: object,
    expiresIn: ExpiresIn = '15m'
) {
    return jwt.sign(payload, ACCESS_SECRET, { expiresIn })
}

export function generateRefreshToken(
    payload: object,
    expiresIn: ExpiresIn = '7d'
) {
    return jwt.sign(payload, REFRESH_SECRET, { expiresIn })
}

export function verifyAccessToken(token: string) {
    return jwt.verify(token, ACCESS_SECRET)
}

export function verifyRefreshToken(token: string) {
    return jwt.verify(token, REFRESH_SECRET)
}

//========= password, crypto

export function cryptoHash(password: string, salt: string) {
    return crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex')
}

export function createPaswordHash(password: string) {
    const salt = crypto.randomBytes(16).toString('hex')
    const hash = cryptoHash(password, salt)

    return { salt, hash }
}

export function validatePaswordHash(
    password: string,
    hash: string,
    salt: string
) {
    const _hash = cryptoHash(password, salt)
    return hash === _hash
}

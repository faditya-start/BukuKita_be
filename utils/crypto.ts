import { sign, verify } from 'jsonwebtoken'
import { hash, compare } from 'bcrypt'

const SECRET = process.env.JWT_SECRET || 'secret'

export const generateToken = (payload: any) => {
    return sign(payload, SECRET, { expiresIn: '1d' })
}

export const verifyToken = (token: string) => {
    try {
        return verify(token, SECRET)
    } catch (e) {
        return null
    }
}

export const hashPassword = async (password: string) => {
    return hash(password, 10)
}

export const comparePassword = async (password: string, hashed: string) => {
    return compare(password, hashed)
}

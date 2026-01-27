import { Hono } from 'hono'
import { generateToken, hashPassword, comparePassword, verifyToken } from './crypto'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = new Hono()

// Register
app.post('/register', async (c) => {
    const { email, password } = await c.req.json()
    const hashed = await hashPassword(password)
    const user = await prisma.user.create({
        data: { email, password: hashed },
        select: { id: true, email: true }
    })
    return c.json(user)
})

// Login
app.post('/login', async (c) => {
    const { email, password } = await c.req.json()
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return c.text('User not found', 404)

    const valid = await comparePassword(password, user.password)
    if (!valid) return c.text('Invalid credentials', 401)

    const token = generateToken({ id: user.id, email: user.email })
    return c.json({ token })
})

// Protected route
app.get('/profile', async (c) => {
    const authHeader = c.req.header('Authorization')
    if (!authHeader) return c.text('Unauthorized', 401)

    const token = authHeader.split(' ')[1]
    const payload = token ? verifyToken(token) : null
    if (!payload) return c.text('Invalid token', 403)

    return c.json(payload)
})

export default app
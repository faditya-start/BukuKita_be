import { Hono } from 'hono'
import auth from './utils/auth'

const app = new Hono()

app.route('/auth', auth)

app.get('/', (c) => c.text('Hello Hono!'))

export default app
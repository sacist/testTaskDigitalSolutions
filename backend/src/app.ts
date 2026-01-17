import express, { json } from 'express'
import itemsRouter from './modules/items/items.router'
import cors from 'cors'

const app = express()

app.use(
    cors({
        origin: 'http://localhost:3000',
        credentials: true,
    })
)

app.use(json())
app.use('/items', itemsRouter)
export default app
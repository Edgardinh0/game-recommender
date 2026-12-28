import express, { Express, Request, Response } from "express";
import 'dotenv/config'
import cors from 'cors'
import { runMigrations } from "../scripts/migrate.js";
import similarRoutes from './routes/similar.js'
import authRoutes from './routes/auth.js'
import interactionRoutes from './routes/interact.js'
import usersRouter from './routes/users.js'
import questionsRouter from './routes/questions.js'
import cookieParser from 'cookie-parser'


const app: Express = express()
const port = process.env.PORT || 3000   


app.use(cors({
    origin: ['http://localhost:5173', 'https://game-recommender.netlify.app'],
    credentials: true,
    methods: ['GET', 'POST', 'DELETE', 'PUT', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(express.json())
app.use(cookieParser(process.env.COOKIE_SECRET))
app.use(similarRoutes)
app.use(authRoutes)
app.use(interactionRoutes)
app.use(usersRouter)
app.use(questionsRouter)

app.get('/', (req, res) => {
    res.json('csac')
})

if (process.env.NODE_ENV == 'development') {
    await runMigrations()
}
    

app.listen(port, () => {
    console.log('server is running')
})
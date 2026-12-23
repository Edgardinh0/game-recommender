import {Request, Response, NextFunction} from 'express'
import jwt from 'jsonwebtoken'
import 'dotenv/config'

export function checkJwt(req: Request, res: Response, next: NextFunction) {
    try {
        const header = req.headers.authorization
        const token = header?.split(' ')[1]

        if (!token) {
            return res.status(401).json({error: 'No token provided'})
        }

        try {
            const decodedValue = jwt.verify(token, process.env.JWT_SECRET as string)

            ;(req as any).userId = (decodedValue as any).userId
            ;(req as any).username = (decodedValue as any).username
            next()
        } catch (error) {
            throw error
        }

    } catch(error) {
        return res.status(401).json({ error: 'Invalid token' })
    }
}

import express from 'express'
import pool from '../db/database.js'
import { checkJwt } from '../middleware/jwtcheck.js'

const router = express.Router()

router.get('/api/users/me/likes', checkJwt, async (req, res) => {
    try {
        const userId = (req as any).userId
        const selectQuery = `
        SELECT 
            games.id, 
            games.background_image, 
            games.rating, 
            games.title, 
            games.description, 
            games.release_date,
            
            STRING_AGG(DISTINCT tags.name, ', ') FILTER (WHERE tags.name IS NOT NULL) as tags,
            STRING_AGG(DISTINCT genres.name, ', ') FILTER (WHERE genres.name IS NOT NULL) as genres,
            
            COALESCE(
                (SELECT json_agg(json_build_object('url', image_url, 'position', position) ORDER BY position)
                FROM game_screenshots 
                WHERE game_id = games.id),
                '[]'::json
            ) as screenshots,
            
            (SELECT json_build_object('url', video_url, 'type', video_type) 
            FROM game_trailers 
            WHERE game_id = games.id 
            LIMIT 1) as trailer,
            
            i.created_at

        FROM interactions as i
        JOIN games ON i.game_id = games.id
        LEFT JOIN game_genres ON games.id = game_genres.game_id
        LEFT JOIN genres ON game_genres.genre_id = genres.id
        LEFT JOIN game_tags ON games.id = game_tags.game_id
        LEFT JOIN tags ON game_tags.tag_id = tags.id

        WHERE i.user_id = $1 AND i.action_type = 'like'

        GROUP BY games.id, games.background_image, games.rating, games.title, 
                games.description, games.release_date, i.created_at
        ORDER BY i.created_at DESC
        `        
        const result = await pool.query(selectQuery, [userId])

        return res.status(200).json(result.rows)
    } catch (error) {
        console.log(error)
        return res.status(500).json({Error: 'internal server error'})
    }
})

router.delete('/api/users/me/likes/:gameId', checkJwt, async (req, res) => {
    try {
        const gameId = parseInt(req.params.gameId as string, 10)
        
        const userId = (req as any).userId

        const deleteQuery = `DELETE FROM interactions WHERE game_id = $1 AND user_id = $2 AND action_type = 'like'`
        const result = await pool.query(deleteQuery, [gameId, userId])

        if (result.rowCount === 0) {
            return res.status(404).json({message: 'Like not found'})
        }

        return res.status(200).json({message: 'Like successfully deleted'})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: 'Internal server error'})
    }
})

export default router
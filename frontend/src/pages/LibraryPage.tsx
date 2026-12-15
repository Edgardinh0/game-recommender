import { useEffect } from "react"
import api from "../api/client"
import { useLibraryStore } from "../stores/useLibraryStore"
import GameCardSmall from "../components/ui/GameCardSmall"
import { motion } from "motion/react"

const containerVariants = {
    hidden: {opacity: 0},
    visible: {opacity: 1,
        transition: {
            delayChildren: 0.2,
            staggerChildren: 0.1
        }
    }
}

const itemVariants = {
    hidden: {y: 30, opacity: 0},
    visible: {y: 0, opacity: 1}
}

export default function LibraryPage() {
    const {games, isUpdated, setUpdated, setGames} = useLibraryStore()

    useEffect(() => {
        if (isUpdated) {
            async function getLikes() {
                const result = await api.get('/api/users/me/likes')
                setGames(result.data)
            }

            getLikes()
            setUpdated(false)
        }
    }, [])
    
    if (!games.length) {
        return (
             <div className="flex items-center justify-center h-screen">
                <p className="text-zinc-100 text-xl">You don't have any liked games</p>
            </div>
        )
    }

    return (
        <motion.div className="grid grid-cols-2 p-3 gap-2 md:grid-cols-3 md:gap-5 md:p-3" variants={containerVariants} initial='hidden' animate='visible'>
            {games.map((game) => (
                <motion.div variants={itemVariants} key={game.id}>
                    <GameCardSmall backgroundImage={game.background_image} title={game.title}/>
                </motion.div>
            ))}
        </motion.div>
    )
}
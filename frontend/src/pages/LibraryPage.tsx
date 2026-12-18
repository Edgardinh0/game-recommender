import { useEffect, useState } from "react"
import api from "../api/client"
import { useLibraryStore } from "../stores/useLibraryStore"
import GameCardSmall from "../components/ui/GameCardSmall"
import { AnimatePresence, motion } from "motion/react"
import type { GameInfo } from "../types/GameInfo"
import GameCard from "../components/ui/GameCard"
import { useMutation } from "@tanstack/react-query"
import Toast from "../components/ui/Toast"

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

const MotionGameCard = motion.create(GameCard)

export default function LibraryPage() {
    const {games, isUpdated, setUpdated, setGames} = useLibraryStore()

    const [selectedGame, setSelectedGame] = useState<GameInfo | null>(null)

    const [showToast, setShowToast] = useState<boolean>(false)
    const [toastMessage, setToastMessage] = useState<string | null>(null)

    useEffect(() => {
        if (isUpdated) {
            async function getLikes() {
                const result = await api.get('/api/users/me/likes')
                setGames(result.data)
            }

            getLikes()
            setUpdated(false)
        }
    }, [isUpdated])

    useEffect(() => {
        const handleKeyDown = (event: { key: string }) => {
            if (selectedGame) {
                if (event.key === 'Escape') {
                    setSelectedGame(null)
                }
            }
            }
        window.addEventListener('keydown', handleKeyDown)
            return () => {
                window.removeEventListener('keydown', handleKeyDown)
            }
    }, [selectedGame])

    const onShowToast = (message: string) => {
        setShowToast(true)
        setToastMessage(message)
        setTimeout(() => {
            setShowToast(false)
            setToastMessage(null)
        }, 3000)
    }

    const showModal = (game: GameInfo) => {
        setSelectedGame(game)
    }

    const removeLike = async (gameId: number) => {
        const result = await api.delete(`/api/users/me/likes/${gameId}`)
        return result.data
    }

    const mutation = useMutation({
        mutationFn: removeLike,
        onSuccess: (data, gameId) => {
            setGames(games.filter(game => game.id !== gameId))
            setSelectedGame(null)
            onShowToast(data.message)
        },
        onError: () => {
            setSelectedGame(null)
            onShowToast('Failed to remove the game')
        }
    })

    const onClose = (event: { target: any; currentTarget: any }) => {
        if (event.target === event.currentTarget) {
            setSelectedGame(null)
        }
    }
    
    if (!games.length) {
        return (
             <div className="flex items-center justify-center h-screen">
                <p className="text-zinc-100 text-xl">You don't have any liked games</p>
            </div>
        )
    }

    return (
        <>
            <motion.div className="grid grid-cols-2 p-3 gap-2 md:grid-cols-3 md:gap-5 md:p-3" variants={containerVariants} initial='hidden' animate='visible'>
                {games.map((game) => (
                    <motion.div variants={itemVariants} key={game.id}>
                        <GameCardSmall showModal={() => showModal(game)} backgroundImage={game.background_image} title={game.title}/>
                    </motion.div>
                ))}
            </motion.div>
                
            <AnimatePresence >
                {selectedGame && 
                    <motion.div onClick={onClose} initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
                        <MotionGameCard initial={{opacity: 0, scale: 0.7}} animate={{opacity: 1, scale: 1}} exit={{opacity: 0, scale: 0.7}} removeLike={() => mutation.mutate(selectedGame.id)} isPending={mutation.isPending} key={selectedGame.id} game={selectedGame}/>
                    </motion.div>
                }
            </AnimatePresence>

            <AnimatePresence>
                {showToast && <Toast message={toastMessage}/>}
            </AnimatePresence>
        </> 
    )
}
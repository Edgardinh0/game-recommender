import { useQuery } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";
import api from "../api/client";
import GameCard from "../components/ui/GameCard";
import Loading from "../components/ui/Loading";
import PageNotFound from "../components/ui/PageNotFound";
import { motion, AnimatePresence } from 'motion/react'
import { useState } from "react";
import { useLibraryStore } from "../stores/useLibraryStore";

const MotionGameCard = motion.create(GameCard)

const variants = {
    initial: {opacity: 0, scale: 0.8},
    animate: {opacity: 1, scale: 1},
    exit: (exitType: 'slideLeft' | 'slideRight') => {
        switch (exitType) {
            case 'slideLeft': 
                return {x: -400, opacity: 0, scale: 1.2}
            case 'slideRight':
                return {x: 400, opacity: 0, scale: 1.2}
        }
    }
}

export default function MainPage() {
    const [exitType, setExitType] = useState<'slideLeft' | 'slideRight'>('slideLeft')

    const {setUpdated} = useLibraryStore()
    
    async function getGame() {
        const result = await api.get('/api/games/swipe')
        console.log(result.data)
        return result.data
    } 
    
    const {data, isFetching, isError, refetch} = useQuery({
        queryKey: ['swipe-game'],
        queryFn: getGame,
        refetchOnWindowFocus: false
    })

    async function swipeGame(payload: {gameId: number, action: string}) {
        await api.post(`/api/games/${payload.gameId}/interact`, {
            action_type: payload.action
        })
    }

    const mutation = useMutation({
        mutationFn: swipeGame,
        onSuccess: () => refetch()
    })

    const handleLike = () => {
        setExitType('slideRight')
        setUpdated(true)
        mutation.mutate({gameId: data.id, action: 'like'})
    }

    const handleDislike = () => {
        setExitType('slideLeft')
        mutation.mutate({gameId: data.id, action: 'dislike'})
    }

    return (
        <div className="flex items-center justify-center relative">
            <AnimatePresence mode="wait" custom={exitType}>
                {!isFetching && data &&
                    <MotionGameCard 
                        key={data?.id} 
                        variants={variants} 
                        initial="initial" 
                        animate="animate" 
                        custom={exitType} 
                        exit="exit" 
                        transition={{type: "tween", duration: 0.3, ease: [0.32, 0.72, 0, 1]}} 
                        game={data} 
                        onLike={handleLike} 
                        onDislike={handleDislike} 
                        isPending={mutation.isPending}
                    />
                }
            </AnimatePresence>
            {isFetching && <Loading />}
            {isError && <PageNotFound />}
        </div>

    )
}
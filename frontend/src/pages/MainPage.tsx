import { useQuery } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";
import api from "../api/client";
import GameCard from "../components/ui/GameCard";
import Loading from "../components/ui/Loading";
import PageNotFound from "../components/ui/PageNotFound";
import { motion, AnimatePresence } from 'motion/react'

export default function MainPage() {
    async function getGame() {
        const result = await api.get('/api/games/swipe')
        console.log(result.data)
        return result.data
    } 
    
    const {data, isFetching, isError, error, refetch} = useQuery({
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
        mutation.mutate({gameId: data.id, action: 'like'})
    }

    const handleDislike = () => {
        mutation.mutate({gameId: data.id, action: 'dislike'})
    }

    const MotionGameCard = motion.create(GameCard)

    return (
        <div className="flex items-center justify-center">
            <AnimatePresence mode="wait">
                {!isFetching && <MotionGameCard key={data?.id} game={data} onLike={handleLike} onDislike={handleDislike} isPending={mutation.isPending}/>}
            </AnimatePresence>
            {isFetching && <Loading />}
            {isError && <PageNotFound />}
        </div>

    )
}
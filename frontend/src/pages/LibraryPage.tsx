import { useEffect } from "react"
import api from "../api/client"
import { useLibraryStore } from "../stores/useLibraryStore"
import GameCardSmall from "../components/ui/GameCardSmall"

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
    
    return (
        <div className=" grid grid-cols-2 p-3 gap-2 md:grid-cols-3 md:gap-5 md:p-3">
            {games.map((game) => (
                <GameCardSmall key={game.id} backgroundImage={game.background_image} title={game.title}/>
            ))}
        </div>
    )
}
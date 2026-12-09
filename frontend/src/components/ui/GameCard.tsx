import { useState, useRef } from "react"
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";
import { BiSolidLike } from "react-icons/bi";
import { BiSolidDislike } from "react-icons/bi";

type GameInfo = {
    background_image: string,
    description: string | null,
    genres: string,
    id: number,
    rating: number,
    release_date: string,
    screenshots: Array<{url: string, position: number}>,
    tags: string,
    title: string,
    trailer: {url: string, type: string}
}

type GameProps = {
    game: GameInfo,
    onLike: () => void,
    onDislike: () => void
}

export default function GameCard({game, onLike, onDislike}: GameProps) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const videoRef = useRef<HTMLVideoElement | null>(null)
    const media = [...game.screenshots.map(screen => {return {url: screen.url, type: 'image'}})]
    if (game.trailer) {
        media.push({url: game.trailer.url, type: 'video'})
    }

    const handleNext = () => {
        setCurrentIndex(currentIndex === media.length - 1 ? 0 : currentIndex + 1)
    } 

    const handlePrev = () => {
        setCurrentIndex(currentIndex === 0 ? media.length - 1 : currentIndex - 1)
    }

    const getImageUrl = (url: string) => {
        return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=600&q=80`
    }

    const currentItem = media[currentIndex]
    
    return (
        <div className="flex flex-col gap-4 w-80 md:w-150 aspect-video self-center justify-self-center border-2 border-zinc-100 p-3">
            <span className="text-xl font-bold">{game.title}</span>

            <div className="flex gap-10 justify-center">
                {media.map((_, index) => (
                    <div key={index} className={`w-10 h-2 rounded-full ${index === currentIndex ? 'bg-white' : 'bg-white/50'}`} />
                ))}
            </div>
            
            <div className="w-full max-w-md aspect-video relative self-center">{media.map((media, index) => (
                media.type === 'image' ? 
                <img src={getImageUrl(currentItem.url)} className={`object-contain ${currentIndex === index ? 'block' : 'hidden'}`} key={index}/> :
                <video key={index} src={currentItem.url} ref={videoRef} className={`object-contain ${currentIndex === index ? 'block' : 'hidden'}`} autoPlay playsInline/>
            ))}
                <>
                    <button className="absolute inset-y-0 w-1/5 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity" onClick={handlePrev}><FaArrowLeft /></button>
                    <button className="absolute inset-y-0  right-0 w-1/5 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity" onClick={handleNext}><FaArrowRight /></button>
                </>
            </div>
            
            <span className="text-zinc-100 md:text-xl">{game.genres}</span>
            <span className="text-zinc-100 md:text-xl">{game.release_date.split('T')[0]}</span>
            <span className="text-zinc-100 md:text-xl">Rating - {game.rating} / 5</span>
            <span className="text-zinc-100 md:text-xl">{game.tags}</span>

            <div className="flex justify-evenly">
                <button onClick={onDislike} className="hover:cursor-pointer"><BiSolidDislike className="w-10 h-10"/></button>
                <button onClick={onLike} className="hover:cursor-pointer"><BiSolidLike className="w-10 h-10"/></button>
            </div>
        </div>
    )
}
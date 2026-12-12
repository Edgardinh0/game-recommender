import { useState, useRef, useEffect } from "react"
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";
import { BiSolidLike } from "react-icons/bi";
import { BiSolidDislike } from "react-icons/bi";
import { FaPlay } from "react-icons/fa6";
import { FaPause } from "react-icons/fa6";
import { motion } from "motion/react";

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
    onDislike: () => void,
    isPending: boolean,
    ref: React.Ref<HTMLDivElement>
}

export default function GameCard({game, onLike, onDislike, isPending, ref}: GameProps) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isPlaying, setIsPlaying] = useState(true)
    const videoRef = useRef<HTMLVideoElement | null>(null)
    const media = [...game.screenshots.map(screen => {return {url: screen.url, type: 'image'}})]

    useEffect(() => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.play()
            } else {
                videoRef.current.pause()
            }
        }
    }, [isPlaying, currentIndex])

    if (game.trailer) {
        media.push({url: game.trailer.url, type: 'video'})
    }

    const handleNext = () => {
        setCurrentIndex(currentIndex === media.length - 1 ? 0 : currentIndex + 1)
        setIsPlaying(true)
    } 

    const handlePrev = () => {
        setCurrentIndex(currentIndex === 0 ? media.length - 1 : currentIndex - 1)
        setIsPlaying(true)
    }

    const handleVideo = () => {
        setIsPlaying(prev => !prev)
    }

    const getImageUrl = (url: string) => {
        return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=600&q=80`
    }

    const currentItem = media[currentIndex]
    
    return (
        <div ref={ref} className="flex flex-col gap-4 w-80 md:w-150 self-center justify-self-center border-2 border-zinc-100 p-3">
            <span className="text-xl font-bold">{game.title}</span>

            <div className="flex gap-3 md:gap-10 justify-center">
                {media.map((_, index) => (
                    <div key={index} className={`w-10 h-2 rounded-full ${index === currentIndex ? 'bg-white' : 'bg-white/50'}`} />
                ))}
            </div>
            
            <div className="w-full bg-zinc-900 overflow-hidden max-w-md aspect-video relative self-center">{media.length > 0 ? media.map((media, index) => (
                media.type === 'image' &&
                <img src={getImageUrl(media.url)} className={`object-contain ${currentIndex === index ? 'block' : 'hidden'}`} key={index}/>
            )) : <img src={getImageUrl(game.background_image)} className='object-contain' />}
                {currentItem?.type === 'video' && <video src={currentItem.url} ref={videoRef} className='object-contain' playsInline/>}
                <div className="flex justify-between absolute inset-y-0 w-full  ">
                    <button className="w-1/5 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity" disabled={isPending} onClick={handlePrev}><FaArrowLeft /></button>
                    {currentItem?.type === 'video' && <button className="w-1/5 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity" disabled={isPending} onClick={handleVideo}>{isPlaying ? <FaPause /> : <FaPlay />}</button>}
                    <button className=" w-1/5 flex items-center justify-center opacity-0  hover:opacity-100 transition-opacity" disabled={isPending} onClick={handleNext}><FaArrowRight /></button>
                </div>
            </div>
            
            <span className="text-zinc-100 md:text-xl">{game.genres}</span>
            <span className="text-zinc-100 md:text-xl">{game.release_date.split('T')[0]}</span>
            <span className="text-zinc-100 md:text-xl">Rating - {game.rating} / 5</span>
            <span className="text-zinc-100 md:text-xl">{game.tags}</span>

            <div className="flex justify-evenly">
                <motion.button whileHover={{ scale: 1.05, y: -2}} whileTap={{ scale: 0.95, y: 1}} onClick={onDislike} className="hover:cursor-pointer"><BiSolidDislike className="w-10 h-10 md:w-15 md:h-15"/></motion.button>
                <motion.button whileHover={{ scale: 1.05, y: -2}} whileTap={{ scale: 0.95, y: 1}} onClick={onLike} className="hover:cursor-pointer"><BiSolidLike className="w-10 h-10 md:w-15 md:h-15"/></motion.button>
            </div>
        </div>
    )
}
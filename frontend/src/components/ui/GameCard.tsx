import { useState, useRef, useEffect } from "react"
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";
import { BiSolidLike } from "react-icons/bi";
import { BiSolidDislike } from "react-icons/bi";
import { FaPlay } from "react-icons/fa6";
import { FaPause } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";
import { getImageUrl } from "../../utils/getImageUrl";
import type { GameInfo } from '../../types/GameInfo.ts'
import { useLocation } from "@tanstack/react-router";

type GameProps = {
    game: GameInfo,
    onLike?: () => void,
    onDislike?: () => void,
    removeLike?: () => void,
    isPending?: boolean,
    ref: React.Ref<HTMLDivElement>
}

const variants = {
    initial: (pictureChange: 'left' | 'right') => {
        switch (pictureChange) {
            case 'right':
                return {x: 500, opacity: 0, scale: 0.8}
            case 'left':
                return {x: -500, opacity: 0, scale: 0.8}
        }
    },
    animate: {x: 0, opacity: 1, scale: 1},
    exit: (pictureChange: 'left' | 'right') => {
        switch (pictureChange) {
            case 'right':
                return {x: -500, opacity: 0, scale: 0.8}
            case 'left':
                return {x: 500, opacity: 0, scale: 0.8}
        }
    }
}

export default function GameCard({game, onLike, onDislike, removeLike, isPending, ref}: GameProps) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isPlaying, setIsPlaying] = useState(true)
    const [pictureChange, setPictureChange] = useState<'left' | 'right'>('right')
    const videoRef = useRef<HTMLVideoElement | null>(null)
    const media = [...game.screenshots.map(screen => {return {url: screen.url, type: 'image'}})]
    const location = useLocation()

    //Custom autoPlay + pausing video if the currentIndex changes + sync with play buttons
    useEffect(() => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.play()
            } else {
                videoRef.current.pause()
            }
        }
    }, [isPlaying, currentIndex])

    //Preload all images so the animation doesnt break
    useEffect(() => {
        media.forEach((item) => {
            if (item.type === 'image') {
                const img = new Image()
                img.src = getImageUrl(item.url)
            }
        })
    }, [currentIndex])

    if (game.trailer) {
        media.push({url: game.trailer.url, type: 'video'})
    }

    const handleNext = () => {
        setPictureChange('right')
        setCurrentIndex(currentIndex === media.length - 1 ? 0 : currentIndex + 1)
        setIsPlaying(true)
    } 

    const handlePrev = () => {
        setPictureChange('left')
        setCurrentIndex(currentIndex === 0 ? media.length - 1 : currentIndex - 1)
        setIsPlaying(true)
    }

    const handleVideo = () => {
        setIsPlaying(prev => !prev)
    }

    const currentItem = media[currentIndex]
    
    return (
        <div ref={ref} className="flex flex-col gap-4 w-80 md:w-150 self-center bg-zinc-950 justify-self-center border-2 border-zinc-100 p-3">
            <span className="text-xl font-bold">{game.title}</span>

            <div className="flex gap-3 md:gap-10 justify-center">
                {media.map((_, index) => (
                    <div key={index} className={`w-10 h-2 rounded-full ${index === currentIndex ? 'bg-white' : 'bg-white/50'}`} />
                ))}
            </div>
            
            <div className="w-full overflow-hidden max-w-md aspect-video relative self-center">
                <AnimatePresence mode="popLayout" custom={pictureChange}>
                    <motion.div
                        key={currentIndex}
                        variants={variants}
                        custom={pictureChange}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={{type: 'tween'}}
                        className="w-full h-full flex items-center justify-center"
                    >
                        {media.length > 0 ? (
                            currentItem?.type === 'image' ? (
                                <img
                                    src={getImageUrl(currentItem.url)}
                                    className="object-contain w-full h-full"
                                />
                            ) : currentItem?.type === 'video' ? (
                                <video
                                    src={currentItem.url}
                                    ref={videoRef}
                                    className="object-contain w-full h-full"
                                    playsInline
                                />
                            ) : null
                        ) : (
                            <img
                                src={getImageUrl(game.background_image)}
                                className="object-contain w-full h-full"
                            />
                        )}
                    </motion.div>
                </AnimatePresence>

                <div className="flex justify-between absolute inset-y-0 w-full z-10">
                    <button
                        className="w-1/5 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                        disabled={isPending}
                        onClick={handlePrev}
                    >
                        <FaArrowLeft />
                    </button>

                    {currentItem?.type === 'video' && (
                        <button
                            className="w-1/5 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                            disabled={isPending}
                            onClick={handleVideo}
                        >
                            {isPlaying ? <FaPause /> : <FaPlay />}
                        </button>
                    )}

                    <button
                        className="w-1/5 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                        disabled={isPending}
                        onClick={handleNext}
                    >
                        <FaArrowRight />
                    </button>
                </div>
            </div>


            <span className="text-zinc-100 md:text-xl">{game.genres}</span>
            <span className="text-zinc-100 md:text-xl">{game.release_date.split('T')[0]}</span>
            <span className="text-zinc-100 md:text-xl">Rating - {game.rating} / 5</span>
            <span className="text-zinc-100 md:text-xl">{game.tags}</span>

            {location.pathname === '/' && <div className="flex justify-evenly">
                <motion.button whileHover={{ scale: 1.05, y: -2}} whileTap={{ scale: 0.95, y: 1}} onClick={onDislike} className="cursor-pointer border md:border-2 rounded-full p-3"><BiSolidDislike className="w-10 h-10 md:w-15 md:h-15"/></motion.button>
                <motion.button whileHover={{ scale: 1.05, y: -2}} whileTap={{ scale: 0.95, y: 1}} onClick={onLike} className="cursor-pointer border md:border-2 rounded-full p-3"><BiSolidLike className="w-10 h-10 md:w-15 md:h-15"/></motion.button>
            </div>}

            {location.pathname === '/library' &&
                <motion.button whileHover={{ scale: 1.05, y: -2}} whileTap={{ scale: 0.95, y: 1}} onClick={removeLike} className="custom-btn" disabled={isPending}>Remove Like</motion.button>
            }
        </div>
    )
}
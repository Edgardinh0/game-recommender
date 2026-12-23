import { getImageUrl } from "../../utils/getImageUrl"
import { motion } from "motion/react"

interface GameCardSmallProps {
    backgroundImage: string,
    title: string,
    showModal: () => void
}

const variants = {
    rest: {y: 10},
    hover: {opacity: 1, y: 0},
}

export default function GameCardSmall({backgroundImage, title, showModal}: GameCardSmallProps) {

    return (
        <motion.div onClick={showModal} whileHover={{y: -5}} whileTap={{y: 3}} className="relative w-full cursor-pointer">
            <img className="rounded-2xl aspect-square object-cover" src={getImageUrl(backgroundImage)} />
            <motion.div className="absolute inset-0 flex justify-center opacity-100 md:opacity-0" variants={variants} initial='rest' animate='rest' whileHover='hover'>
                <span className="text-zinc-100 text-3xl font-bold [-webkit-text-stroke:1px_black]">{title}</span>
            </motion.div>
        </motion.div>
    )
}
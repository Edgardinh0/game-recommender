import { getImageUrl } from "../../utils/getImageUrl"
import { motion } from "motion/react"

interface GameCardSmallProps {
    backgroundImage: string,
    title: string
}

const variants = {
    rest: {opacity: 0, y: 10},
    hover: {opacity: 1, y: 0},
}

export default function GameCardSmall({backgroundImage, title}: GameCardSmallProps) {

    return (
        <motion.div whileHover={{y: -5, cursor: 'pointer'}} whileTap={{y: 3}} className="relative w-full">
            <img className="rounded-2xl" src={getImageUrl(backgroundImage)} />
            <motion.div className="absolute inset-0 flex justify-center" variants={variants} initial='rest' animate='rest' whileHover='hover'>
                <span className="text-zinc-100 text-3xl font-bold [-webkit-text-stroke:1px_black]">{title}</span>
            </motion.div>
        </motion.div>
    )
}
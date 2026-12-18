import { motion } from "motion/react"

interface ToastProps {
    message: string | null
}

export default function Toast({message}: ToastProps) {
    return (
        <motion.div 
            initial={{y: 40, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            exit={{y: 40, opacity: 0}}
            transition={{duration: 0.5, type: 'spring'}}
            className="fixed z-99 bottom-8 right-8 bg-zinc-950 p-5 border-2 border-zinc-300"
        >
            {message && <span className="text-zinc-100 text-xl md:text-4xl">{message}</span>}
        </motion.div>
    )
}
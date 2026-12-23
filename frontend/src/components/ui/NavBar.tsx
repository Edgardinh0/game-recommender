import { useLocation, useNavigate } from "@tanstack/react-router"
import { useUserInfoStore } from "../../stores/UserInfoStore"
import { useAuthStore } from "../../stores/AuthStore"
import { AnimatePresence, motion } from "motion/react"
import useIsNotPhone from "../../hooks/useIsNotPhone"
import { useState } from "react"
import api from "../../api/client"


export default function NavBar() {
    const navigate = useNavigate()
    const location = useLocation()
    const isNotPhone = useIsNotPhone()

    const [isOpen, setIsOpen] = useState(false)
    
    const {removeToken} = useAuthStore()
    const {clearUser, username} = useUserInfoStore()
    
    const logout = async () => {
        await api.post('/api/auth/logout')
        removeToken()
        clearUser()
        navigate({
            to: '/login'
        })
    }

    return isNotPhone ? (
        <div className='bg-zinc-950 grid grid-cols-3 border-b p-5 items-center sticky top-0 z-1'>
            <span className="text-xl">Welcome back, {username}!</span>
            {location.pathname === '/' && <motion.button whileHover={{y: -1}} whileTap={{y: 2}} className="custom-btn justify-self-center" onClick={() => navigate({to: '/library'})}>Library</motion.button>}
            {location.pathname === '/library' && <motion.button whileHover={{y: -1}} whileTap={{y: 2}} className="custom-btn justify-self-center" onClick={() => navigate({to: '/'})}>Get Games</motion.button>}
            <motion.button whileHover={{y: -1}} whileTap={{y: 2}} className='custom-btn justify-self-end' onClick={logout}>Logout</motion.button>
        </div>
    ) :
        (
            <>
                <header className="sticky top-0 z-30 flex items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 py-3">
                    <motion.button
                        onClick={() => setIsOpen(true)}
                        className="custom-btn"
                        whileHover={{ y: -1 }}
                        whileTap={{ y: 2 }}
                    >
                        {">"}
                    </motion.button>
                    <span className="text-sm font-medium text-zinc-400">
                        {location.pathname === '/library' ? 'Library' : 'Get Games'}
                    </span>
                </header>
                
                {/* Backdrop (only rendered when open) */}
                <AnimatePresence>
                    {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 z-48 bg-zinc-950/70"
                    />
                    )}
                </AnimatePresence>

                {/* Always-mounted Drawer*/}
                <motion.aside
                    initial={false}
                    animate={{ x: isOpen ? 0 : "-100%" }}
                    transition={{ type: "spring", stiffness: 350, damping: 35 }}
                    className="fixed inset-y-0 left-0 z-49 flex w-64 flex-col items-center gap-15 border-r bg-zinc-950 p-5"
                >
                    {/* Button attached to the right edge of the drawer */}
                    <motion.button
                        onClick={() => setIsOpen((prev) => !prev)}
                        className="self-end ml-2 z-51 custom-btn"
                        whileHover={{ y: -1 }}
                        whileTap={{ y: 2 }}
                    >
                        {"<"}
                    </motion.button>
                    <span className="text-xl">Welcome back, {username}!</span>

                    {location.pathname === "/" && (
                        <motion.button
                            whileHover={{ y: -1 }}
                            whileTap={{ y: 2 }}
                            className="custom-btn justify-self-center"
                            onClick={() => {
                            navigate({ to: "/library" });
                            setIsOpen(false);
                        }}
                    >
                        Library
                    </motion.button>
                    )}

                    {location.pathname === "/library" && (
                        <motion.button
                            whileHover={{ y: -1 }}
                            whileTap={{ y: 2 }}
                            className="custom-btn justify-self-center"
                            onClick={() => {
                            navigate({ to: "/" });
                            setIsOpen(false);
                        }}
                    >
                        Get Games
                    </motion.button>
                    )}

                <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ y: 2 }}
                    className="custom-btn justify-self-end"
                    onClick={logout}
                >
                    Logout
                </motion.button>
            </motion.aside>
        </> 
    )
}
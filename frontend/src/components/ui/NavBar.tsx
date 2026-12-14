import { useLocation, useNavigate } from "@tanstack/react-router"
import { useUserInfoStore } from "../../stores/UserInfoStore"
import { useAuthStore } from "../../stores/AuthStore"
import { motion } from "motion/react"

export default function NavBar() {
    const navigate = useNavigate()
    const location = useLocation()
    
    const {removeToken} = useAuthStore()
    const {clearUser, username} = useUserInfoStore()
    
    const logout = () => {
        removeToken()
        clearUser()
        navigate({
        to: '/login'
        })
    }

    return (
        <div className='bg-zinc-950 grid grid-cols-3 border-b p-5 items-center sticky top-0 z-1'>
            <span className="text-xl">Welcome back, {username}!</span>
            {location.pathname === '/' && <motion.button whileHover={{y: -1}} whileTap={{y: 2}} className="custom-btn justify-self-center" onClick={() => navigate({to: '/library'})}>Library</motion.button>}
            {location.pathname === '/library' && <motion.button whileHover={{y: -1}} whileTap={{y: 2}} className="custom-btn justify-self-center" onClick={() => navigate({to: '/'})}>Get Games</motion.button>}
            <motion.button whileHover={{y: -1}} whileTap={{y: 2}} className='custom-btn justify-self-end' onClick={logout}>Logout</motion.button>
        </div>
    )
}
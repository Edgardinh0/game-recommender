import { useNavigate } from "@tanstack/react-router"
import { useUserInfoStore } from "../../stores/UserInfoStore"
import { useAuthStore } from "../../stores/AuthStore"

export default function NavBar() {
    const navigate = useNavigate()
    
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
        <div className='flex border-b p-5 items-center justify-between'>
            <span className="text-xl">Welcome back, {username}!</span>
            <button className='custom-btn' onClick={logout}>Logout</button>
        </div>
    )
}
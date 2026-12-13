import { createRootRoute, Outlet, redirect, useLocation } from '@tanstack/react-router'
import { useAuthStore } from '../stores/AuthStore'
import { useUserInfoStore } from '../stores/UserInfoStore'
import PageNotFound from '../components/ui/PageNotFound'
import NavBar from '../components/ui/NavBar'
import { AnimatePresence, motion } from 'motion/react'

const RootLayout = () => {
  const location = useLocation()
  const showNavbar = location.pathname !== '/login' && location.pathname !== '/register' && location.pathname !== '/questions'

  return (
    <div className='bg-zinc-950 min-h-screen text-zinc-100 flex flex-col gap-3'>
      {showNavbar && <NavBar />}
      <Outlet />
    </div> 
  )
}

export const Route = createRootRoute({ 
  beforeLoad: ({location}) => {
    const token = useAuthStore.getState().token

    const testVector = useUserInfoStore.getState().testVector

    const isPublicRoute = location.pathname === '/login' || location.pathname === '/register'

    if (!isPublicRoute && !token) {
      throw redirect({to: '/login'})
    }
    
    if (location.pathname !== '/questions' && token && !testVector) {
      throw redirect({to: '/questions'})
    }
  },
  component: RootLayout,
  notFoundComponent: PageNotFound})
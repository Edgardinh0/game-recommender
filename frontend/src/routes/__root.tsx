import { createRootRoute, Outlet, redirect, useLocation } from '@tanstack/react-router'
import { useAuthStore } from '../stores/AuthStore'
import { useUserInfoStore } from '../stores/UserInfoStore'
import PageNotFound from '../components/ui/PageNotFound'
import NavBar from '../components/ui/NavBar'
import api from '../api/client'

const RootLayout = () => {
  const location = useLocation()
  const showNavbar = location.pathname !== '/login' && location.pathname !== '/register' && location.pathname !== '/questions'

  return (
    <div className='bg-zinc-950 min-h-screen w-full overflow-x-clip text-zinc-100 flex flex-col gap-3'>
      {showNavbar && <NavBar />}
      <Outlet />
    </div> 
  )
}

export const Route = createRootRoute({ 
  beforeLoad: async ({location}) => {
    const token = useAuthStore.getState().token

    const updateToken = useAuthStore.getState().updateToken

    const testVector = useUserInfoStore.getState().testVector

    const isPublicRoute = location.pathname === '/login' || location.pathname === '/register'

    let newToken

    if (!isPublicRoute && !token) {
      try {
        const refreshResponse = await api.post('/api/auth/refresh')

        if (refreshResponse) {
          updateToken(refreshResponse.data.token)
          newToken = useAuthStore.getState().token
          console.log('beforeLoad path:', location.pathname, 'token:', useAuthStore.getState().token)
        }
      } catch (error) {
        throw redirect({to: '/login'})
      }
    }
    
    if (location.pathname !== '/questions' && newToken && !testVector) {
      throw redirect({to: '/questions'})
    }
  },
  component: RootLayout,
  notFoundComponent: PageNotFound})
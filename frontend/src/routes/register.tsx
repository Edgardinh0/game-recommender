import { createFileRoute, redirect } from '@tanstack/react-router'
import RegisterPage from '../pages/RegisterPage'
import { useAuthStore } from '../stores/AuthStore'
import { useUserInfoStore } from '../stores/UserInfoStore'

export const Route = createFileRoute('/register')({
  component: RegisterPage,
  beforeLoad: () => {
          const token = useAuthStore.getState().token
          const testVector = useUserInfoStore.getState().testVector
  
          if (token && testVector) {
               throw redirect({
                  to: '/'
              })
          } else if (token && !testVector) {
              throw redirect({
                  to: '/questions'
              })
          }
      }
})

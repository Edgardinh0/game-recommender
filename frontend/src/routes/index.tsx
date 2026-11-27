import { createFileRoute } from '@tanstack/react-router'
import { useUserInfoStore } from '../stores/UserInfoStore'


export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {

  return <div></div>
}
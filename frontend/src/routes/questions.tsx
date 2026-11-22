import { createFileRoute } from '@tanstack/react-router'
import QuestionsPage from '../pages/QuestionsPage'

export const Route = createFileRoute('/questions')({
  component: RouteComponent,
})

function RouteComponent() {
  
    return (
    <div className='min-h-screen flex flex-col items-center justify-center p-5 border-2 rounded-2xl gap-5'>
        <QuestionsPage />
    </div>
  )
}

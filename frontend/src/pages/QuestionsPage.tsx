import { useQuery } from "@tanstack/react-query"
import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"
import { useQuestionStore } from "../stores/QuestionStore"
import Loading from "../components/ui/Loading"
import QuestionCard from "../components/ui/QuestionCard"
import api from "../api/client"
import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"

const variants = {
    initial: (changeQuestionDirection: 'prev' | 'next') => {
        switch(changeQuestionDirection) {
            case 'prev':
                return {y: -10, opacity: 0}
            case 'next':
                return {y: 10, opacity: 0}
        }
    },
    animate: {y: 0, opacity: 1},
    exit: (changeQuestionDirection: 'prev' | 'next') => {
        switch(changeQuestionDirection) {
            case 'prev':
                return {y: 10, opacity: 0}
            case 'next':
                return {y: -10, opacity: 0}
        }
    },
}

export default function QuestionsPage() {
    
    const [testActive, setTestActive] = useState(false)

    const [changeQuestionDirection, setChangeQuestionDirections] = useState<'prev' | 'next'>('next')
    
    const navigate = useNavigate({from: '/questions'})

    const {answers, currentQuestion, setAnswer, nextQuestion, prevQuestion} = useQuestionStore()

    type Questions = {
        id: number,
        q_text: string
    }

    async function getQuestions() {
        const result = await api.get('/api/test/questions')
        return result.data.questions as Questions[]
    }

    async function sendAnswers() {
        const answersArray = Object.entries(answers).map(([questionsId, rating]) => ({
            q_id: Number(questionsId),
            score: Number(rating)
        }))
        console.log(answersArray)
        await api.post('/api/test/submit', {answers: answersArray})
    }

    function submitAnswers() {
        mutation.mutate()
    }

    function getNextQuestion(questionId: number, rating: number) {
        setAnswer(questionId, rating)
        setChangeQuestionDirections('next')
        nextQuestion()
    }

    function getPreviousQuestion() {
        setChangeQuestionDirections('prev')
        prevQuestion()
    }

    const {data, isLoading, isError} = useQuery({
        queryKey: ['questions'],
        queryFn: getQuestions,
        enabled: testActive
    })

    const mutation = useMutation({
        mutationFn: sendAnswers,
        onSuccess: () => {
            navigate({
                to: '/'
            })
        }
    })

    let question: string = data?.[currentQuestion]?.q_text || ''
    let questionId: number = data?.[currentQuestion]?.id as number
    let totalQuestions: number = data?.length ? data.length - 1 : 0
    
    return(
       <>
        {!testActive && <span className='text-2xl md:text-4xl text-zinc-100 text-wrap text-center'>First Time? Complete this test to begin your gaming journey</span>}
        {!testActive && <button className="custom-btn" onClick={() => setTestActive(true)}>Start the Test</button>}
        {isLoading && <Loading />}
        {isError && <div>Error</div>}
        {testActive && <span className="text-zinc-100 text-xl">Question{" "}
            <AnimatePresence mode='popLayout' custom={changeQuestionDirection}>
                <motion.span key={currentQuestion} transition={{duration: 0.2, ease: 'easeOut'}} custom={changeQuestionDirection} variants={variants} initial='initial' animate='animate' exit='exit' className="inline-block">{currentQuestion + 1}</motion.span> 
            </AnimatePresence>
            {" "}out of {totalQuestions + 1}
        </span>}
        {testActive && <span className="text-zinc-100 text-center">Choose between 1 and 5, where 1 - not at all, and 5 - absolutely</span>}
        {testActive && data && <QuestionCard totalQuestions={totalQuestions} answers={answers} question={question} currentQuestion={currentQuestion} questionId={questionId} getNextQuestion={getNextQuestion} getPrevQuestion={getPreviousQuestion} submitAnswers={submitAnswers}/>}
       </>
    )
}
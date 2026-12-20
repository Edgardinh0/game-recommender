import { useState } from "react"
import { useEffect } from "react"
import { useQuestionStore } from "../../stores/QuestionStore"
import { motion } from "motion/react"

type Questions = {
    totalQuestions: number,
    answers: Record<number, number>,
    question: string,
    currentQuestion: number,
    questionId: number,
    getNextQuestion: (questionId: number, rating: number) => void,
    getPrevQuestion: () => void,
    submitAnswers: () => void
}

export default function QuestionCard(props: Questions) {
    
    const {totalQuestions, answers, question, currentQuestion, questionId, getNextQuestion, getPrevQuestion, submitAnswers} = props

    const {setAnswer} = useQuestionStore()

    const [answer, setAnswers] = useState(answers[questionId] || 0)

    useEffect(() => {
        setAnswers(answers[questionId] || 0)
        console.log(answers)
    }, [questionId])

    return (
        <div className="border-2 p-4 rounded-2xl w-85 md:w-3/4 flex flex-col items-center gap-4">
            <div className="text-xl md:text-2xl text-center">{question}</div>
            <div className="flex justify-evenly w-80 md:w-1/2 text-2xl">
                {[1,2,3,4,5].map((num) => (
                    <label key={num} className="flex flex-col gap-2 items-center cursor-pointer">
                        <input type='radio' name="answer" value={num} checked={answer === num} onChange={(e) => setAnswers(Number(e.currentTarget.value))} className="appearance-none w-7 h-7 bg-zinc-100 border-zinc-100 rounded-full border-2 hover:bg-violet-600 checked:border-violet-600 checked:bg-violet-600 checked:hover:bg-violet-800 transition-colors cursor-pointer" ></input>
                        {num}
                    </label>
                ))}
            </div>
            <div className="flex justify-center w-3/4 gap-20 md:gap-40">
                {currentQuestion !== 0 && <motion.button className="custom-btn w-25" whileHover={{ y: -1 }} whileTap={{ y: 2 }} onClick={() => {
                        getPrevQuestion()
                        }
                    }
                    >
                        Previous
                    </motion.button>}

                <motion.button disabled={answer === 0} className='custom-btn disabled:cursor-not-allowed w-25' whileHover={{ y: -1 }} whileTap={{ y: 2 }} onClick={() => {
                            if (currentQuestion === totalQuestions) {
                                setAnswer(questionId, answer)
                                submitAnswers()
                            } else {
                                getNextQuestion(questionId, answer)
                            }
                        }
                    }
                    >
                        {currentQuestion === totalQuestions ? 'Finish the Test' : 'Next'}
                </motion.button>
            </div>
        </div>
    )
}
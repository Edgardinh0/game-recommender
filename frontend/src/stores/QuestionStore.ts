import { create } from "zustand";

interface QuestionState {
    answers: Record<number, number>
    currentQuestion: number
    setAnswer: (questionsId: number, rating: number) => void
    nextQuestion: () => void
    prevQuestion: () => void
}

export const useQuestionStore = create<QuestionState>((set) => ({
    answers: {},
    currentQuestion: 0,
    setAnswer: (questionId, rating) => set((state) => ({
        answers: {...state.answers, [questionId]: rating}
    })),

    nextQuestion: () => set((state) => ({
        currentQuestion: state.currentQuestion + 1
    })),

    prevQuestion: () => set((state) => ({
        currentQuestion: state.currentQuestion - 1
    }))
}))
import { createFileRoute } from "@tanstack/react-router";
import LoginPage from '../pages/LoginPage.tsx'
import { useAuthStore } from "../stores/AuthStore.ts";
import { useUserInfoStore } from "../stores/UserInfoStore.ts";
import { redirect } from "@tanstack/react-router";

export const Route = createFileRoute('/login')({
    component: LoginPage,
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
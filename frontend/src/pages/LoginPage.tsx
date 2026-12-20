import * as z from 'zod'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import api from '../api/client'
import { AxiosError } from 'axios'
import { Link } from '@tanstack/react-router'
import { useNavigate } from '@tanstack/react-router'
import { useAuthStore } from '../stores/AuthStore'
import { useUserInfoStore } from '../stores/UserInfoStore'
import cn from '../utils/cn'
import { motion } from 'motion/react'

const LoginUserSchema = z.object({
    username: z.string()
        .min(1, {error: 'Input your username'})
        .regex(/^[a-zA-Z0-9_]+$/, {error: 'Username must consist of only letters, numbers and _'}),
    password: z.string()
        .min(1, {error: 'Input your password'})
})

type LoginUserSchemaType = z.infer<typeof LoginUserSchema>

export default function LoginPage() {
    const { register, handleSubmit, formState: {errors}, setError } = useForm<LoginUserSchemaType>({
        resolver: zodResolver(LoginUserSchema)
    })

    const navigate = useNavigate({from: '/login'})

    const updateToken = useAuthStore((token) => token.updateToken)

    const setUsername = useUserInfoStore((username) => username.setUsername)

    const setTestVector = useUserInfoStore((testVector) => testVector.setTestVector)

    const [serverError, setServerError] = useState(false)

    async function loginUser(data: {username: string, password: string}) {
        const result = await api.post('/api/auth/login', data)
        updateToken(result.data.token)
        setUsername(result.data.user.username)
        if (result.data.user.test_profile_vector) {
            setTestVector(result.data.user.test_profile_vector)
        }
        return result.data.user.test_profile_vector
    }

    const mutation = useMutation({
        mutationFn: loginUser,
        onSuccess: (data) => {
            
            if (data) {
                navigate({
                    to: '/'
                })
            } else {
                navigate({
                    to: '/questions'
                })
            }
        },
        onError: (error: AxiosError<{ error?: string }>) => {
            if (error.response) {
                console.log(error.response.data.error)
                const serverMessage = error.response.data.error || 'Authorization Error'
                setError('username', {type: 'custom', message: serverMessage})
            } else if (error.request) {
                setServerError(true)
            } else {
                console.error('Request Error')
                setServerError(true)
            }
        }
    })

    const onSubmit: SubmitHandler<LoginUserSchemaType> = (data) => {
        setServerError(false)
        mutation.mutate(data)
    }

    return (
        <div className='flex flex-col items-center justify-center min-h-screen'>
            <form className='gap-2 flex flex-col w-3/4 md:w-1/3 mb-3 border-2 p-4' onSubmit={handleSubmit(onSubmit)}>
                <input {...register('username')} type='text' placeholder='username' className='placeholder-zinc-400 border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-violet-600'></input>
                <div className={cn('text-red-600 min-h-6', {'opacity-0': !errors.username})}>{errors.username?.message}</div>
                <input {...register('password')} type='password' placeholder='password' className='placeholder-zinc-400 border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-violet-600'></input>
                <div className={cn('text-red-600 min-h-6', {'opacity-0': !errors.password})}>{errors.password?.message}</div>
                <motion.button type='submit' className='custom-btn w-20' whileHover={{ y: -1 }} whileTap={{ y: 2 }}>Login</motion.button>
                <div className={cn('text-red-600 min-h-6', {'opacity-0': !serverError})}>Internal server error</div>
            </form>
            <div className='flex flex-col items-center gap-3'>
                <span>Not registered yet?</span>
                <Link to='/register'>
                    <motion.button className='custom-btn' whileHover={{ y: -1 }} whileTap={{ y: 2 }}>Register</motion.button>
                </Link>
            </div>
        </div>
       
    )
}
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

type ProviderTypes = {
    children: React.ReactNode
}

type ParamsTypes = {
    email: string,
    password: string,
    isLoggedIn: boolean
}

type AuthContextTypes = {
    params: ParamsTypes,
    handleChange: React.ChangeEventHandler<HTMLInputElement>,
    handleLogin: () => void,
}

const initialParams = {
    email: 'admin@test.com',
    password: '',
    isLoggedIn: false
}

export const AuthContext = React.createContext<AuthContextTypes | null>(null)

export const AuthContextProvider = ({ children }: ProviderTypes) => {

    const router = useRouter()
    const [params, setParams] = useState<ParamsTypes>(initialParams)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setParams({
            ...params,
            [name]: value
        })
    }

    const handleLogin = () => {
        if (params?.email === 'admin@test.com' && params?.password === 'admin123') {
            setParams({
                ...params,
                isLoggedIn: true
            })
            router.push('/admin/dashboard')
        }
        else {
            alert('Please Check Email or Password')
        }
    }

    return (
        <AuthContext.Provider value={{ params, handleChange, handleLogin }}>
            {children}
        </AuthContext.Provider>
    )
}


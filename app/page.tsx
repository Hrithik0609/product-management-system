'use client'
import { useContext } from 'react';
import Input from '@/components/Input';
import { AuthContext } from '@/context/AuthContext';
import PrimaryButton from '@/components/PrimaryButton';

const Home = () => {

  const auth = useContext(AuthContext)

  const { params, handleChange, handleLogin } = auth

  return (
    <div className='flex flex-col w-full h-screen items-center justify-center bg-[#f2f2f2]'>

      <div className='flex flex-col w-96 p-4 bg-white gap-4'>

        <h1 className='text-center text-lg font-semibold'>Login</h1>

        <Input
          type="text"
          name="email"
          value={params?.email}
          handleChange={handleChange}
          label="Email"
        />

        <Input
          type="password"
          name="password"
          value={params?.password}
          handleChange={handleChange}
          label="Password"
        />

        <PrimaryButton onClick={handleLogin} label="Submit" />

      </div>

    </div>
  )
}

export default Home
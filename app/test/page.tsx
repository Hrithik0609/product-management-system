'use client'
import { useCount } from '@/store/useCount';
import PrimaryButton from '@/components/PrimaryButton';

const Test = () => {

    const count = useCount(state => state.count)
    const incrementCounter = useCount(state => state.incrementCounter)
    const decrementCounter = useCount(state => state.decrementCounter)

    return (
        <div className='flex flex-col p-6 gap-4'>
            <p className='text-xl text-[#121212]'>{count}</p>
            <PrimaryButton onClick={incrementCounter} label="Increment Counter" />
            <PrimaryButton onClick={decrementCounter} label="Decrement Counter" />
        </div>
    )
}

export default Test
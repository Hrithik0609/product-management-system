import React from 'react'

type PrimaryButtonTypes = {
    label: string,
    onClick: React.MouseEventHandler<HTMLButtonElement>
}

const PrimaryButton = ({ label, onClick }: PrimaryButtonTypes) => {
    return (
        <button
            onClick={onClick}
            className='h-10 px-4 bg-[#121212] text-sm text-white cursor-pointer select-none'
        >
            {label}
        </button>
    )
}

export default PrimaryButton
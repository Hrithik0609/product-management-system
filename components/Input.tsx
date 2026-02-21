import React from 'react';

type InputTypes = {
    type?: string,
    required?: boolean,
    name: string,
    value: string | number,
    label: string,
    handleChange: React.ChangeEventHandler<HTMLInputElement>
}

const Input = ({ type, required = false, name, value, label, handleChange }: InputTypes) => {
    return (
        <input
            type={type}
            name={name}
            value={value}
            required={required}
            placeholder={label}
            onChange={handleChange}
            className='h-10 px-2 border border-[#80808050] outline-none text-sm'
        />
    )
}

export default Input
import React from 'react'

const Dashboard = () => {
  return (
    <div className='flex flex-col w-full gap-4'>

      <div className='grid lg:grid-cols-3 gap-4'>
        <div className='w-full h-60 bg-slate-200 animate-pulse' />
        <div className='w-full h-60 bg-slate-200 animate-pulse' />
        <div className='w-full h-60 bg-slate-200 animate-pulse' />
      </div>

      <div className='grid lg:grid-cols-12 gap-4'>
        <div className='w-full h-96 bg-slate-200 animate-pulse col-span-4' />
        <div className='w-full h-96 bg-slate-200 animate-pulse col-span-8' />
      </div>

      <div className='grid lg:grid-cols-12 gap-4'>
        <div className='w-full h-96 bg-slate-200 animate-pulse col-span-8' />
        <div className='w-full h-96 bg-slate-200 animate-pulse col-span-4' />
      </div>

      <div className='grid lg:grid-cols-2 gap-4'>
        <div className='w-full h-60 bg-slate-200 animate-pulse' />
        <div className='w-full h-60 bg-slate-200 animate-pulse' />
      </div>


    </div>
  )
}

export default Dashboard
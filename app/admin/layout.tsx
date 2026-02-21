'use client'
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type AdminLayoutTypes = {
  children: React.ReactNode
}

type ModuleType = {
  name: string,
  link: string
}

const modulesList = [
  {
    name: 'Dashboard',
    link: '/admin/dashboard'
  },
  {
    name: 'Products',
    link: '/admin/products'
  },
]

const AdminLayout = ({ children }: AdminLayoutTypes) => {

  const pathname = usePathname()

  return (
    <div className='grid lg:grid-cols-12 w-full h-screen'>

      <div className='flex flex-col w-full h-full col-span-2 bg-[#121212] p-6'>
        {
          modulesList?.map((item: ModuleType) => (
            <button
              key={`${item?.name}-module`}
              className={`h-10 ${pathname.includes(item?.link) ? 'bg-cyan-300 text-black' : 'text-white'} text-sm px-4`}>
              <Link href={item?.link}>
                {item?.name}
              </Link>
            </button>
          ))
        }
      </div>

      <div className='flex flex-col w-full h-full col-span-10 p-6 overflow-y-auto'>
        {children}
      </div>

    </div>
  )
}

export default AdminLayout
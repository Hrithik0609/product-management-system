'use client'
import Table from '@/components/Table';
import { useRouter } from 'next/navigation';
import useProducts from '@/api/useProducts';
import PrimaryButton from '@/components/PrimaryButton';

const Products = () => {
  const router = useRouter()
  const { products } = useProducts()
  console.log(products, 'products')

  function handleNavigation() {
    router.push('/admin/products/create')
  }

  return (
    <div className='flex flex-col w-full gap-5'>

      <div className='flex items-center justify-between w-full'>

        <h1 className='text-lg font-semibold text-[#121212]'>Products</h1>

        <PrimaryButton onClick={handleNavigation} label="Add Product" />

      </div>

      <Table
        data={products}
        columns={
          [
            "id",
            "title",
            "sku",
            "brand",
            "availabilityStatus",
            "stock",
          ]
        }
      />

    </div>
  )
}

export default Products
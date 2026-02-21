type Dimensions = {
  width: number
  height: number
  depth: number
}

type MetaInfo = {
  createdAt: string
  updatedAt: string
  barcode: string
  qrCode: string
}

type Review = {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

type Product = {
  id: number
  title: string
  description: string
  category: string
  brand: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  availabilityStatus: string
  minimumOrderQuantity: number
  sku: string
  weight: number

  dimensions: Dimensions
  warrantyInformation: string
  shippingInformation: string
  returnPolicy: string

  images: string[]
  thumbnail: string
  tags: string[]

  reviews: Review[]
  meta: MetaInfo
}

type TableTypes = {
  columns: Array<keyof Product>,
  data: Product[],
}

const Table = ({ columns, data }: TableTypes) => {
  return (
    <div className='flex flex-col w-full overflow-x-auto border border-[#80808050]'>

      <div className='flex items-center'>
        {
          columns?.map((item) => (
            <div key={`${item}-col`} className='h-10 p-3 bg-slate-200 text-[#12121290] w-52 flex items-center text-sm shrink-0'>
              <p>{item}</p>
            </div>
          ))
        }
      </div>

      {
        data?.map((item) => (
          <div key={`${item?.id}-row`} className='flex items-start'>
            {
              columns?.map((col) => (
                <div key={`${col}-col`} className='p-3 w-52 border-t border-[#80808050] text-sm shrink-0'>
                  <p>
                    {item[col] !== undefined
                      ? String(item[col])
                      : '-'}
                  </p>
                </div>
              ))
            }
          </div>
        ))
      }

    </div>
  )
}

export default Table
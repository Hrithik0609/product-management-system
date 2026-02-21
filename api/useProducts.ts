import { useEffect, useState } from 'react'

export type Dimensions = {
    width: number
    height: number
    depth: number
}

export type MetaInfo = {
    createdAt: string
    updatedAt: string
    barcode: string
    qrCode: string
}

export type Review = {
    rating: number
    comment: string
    date: string
    reviewerName: string
    reviewerEmail: string
}

export type Product = {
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

const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([])

    async function getProductsListing() {
        const response = await fetch('https://dummyjson.com/products')
        try {
            if (!response.ok) {
                throw new Error('Something went wrong')
            }
            const data = await response.json()
            setProducts(data.products)
        }
        catch (e) {
            console.log(e)
        }
    }

    useEffect(() => {
        getProductsListing()
    }, [])

    return { products, getProductsListing }

}

export default useProducts
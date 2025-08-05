// components/FeaturedProductsCarousel.tsx
'use client'

import { useQuery } from '@tanstack/react-query'
import Image from 'next/image'

type Product = {
    id: number
    name: string
    image: string
    price: number
}

const fetchFeatured = async (): Promise<Product[]> => {
    const res = await fetch('/api/featured-products')
    if (!res.ok) throw new Error('Network response was not ok')
    return res.json()
}

export function FeaturedProductsCarousel() {
    const { data, isLoading, isError } = useQuery<Product[]>(
        fetchFeatured,
    )

    if (isLoading) return <p>Loading…</p>
    if (isError || !data) return <p>Failed to load.</p>

    return (
        <div className="flex overflow-x-auto space-x-4 py-4">
            {data?.map(p => (
                <div key={p.id} className="min-w-[200px] bg-white rounded shadow p-3">
                    <Image src={p.image} alt={p.name} width={200} height={200} />
                    <h3 className="mt-2 text-lg font-medium">{p.name}</h3>
                    <p className="text-sm">${p.price.toFixed(2)}</p>
                </div>
            ))}
        </div>
    )
}

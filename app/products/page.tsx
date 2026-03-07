import Footer from '@/components/Footer'
import Header from '@/components/Header'
import ProductHeader from '@/components/ProductHeader'
import Products from '@/components/Products'
import React from 'react'

type Props = {}

function page({}: Props) {
  return (
    <main className="font-serif w-full flex flex-col min-h-screen">
      <ProductHeader />
      <Products />
    </main>
  )
}

export default page
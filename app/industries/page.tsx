import IndustriesHeader from '@/components/IndustriesHeader'
import IndustriesImpact from '@/components/IndustriesImpact'
import React from 'react'

type Props = {}

function page({}: Props) {
  return (
    <main className="font-serif w-full flex flex-col min-h-screen">
      <IndustriesHeader />
      <IndustriesImpact />
    </main>
  )
}

export default page
import UseCase from '@/components/UseCase'
import UseCaseHeader from '@/components/UseCaseHeader'
import Services from '@/components/Services'
import React from 'react'

type Props = {}

function page({}: Props) {
  return (
    <main className="font-serif w-full flex flex-col min-h-screen">
      <UseCaseHeader />
      <Services />
    </main>
  )
}

export default page
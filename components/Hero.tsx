import React from 'react'
import { Button } from './ui/button'

type Props = {}

export default function Hero({ }: Props) {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-center text-balance max-w-4xl text-white drop-shadow-md font-medium leading-relaxed">
        Pleuth: optimizing workflows in hard engineering industries using AWS cloud synchronized AI applications, sensors and an autonomous mobile robot
      </p>
    </div>
  )
}
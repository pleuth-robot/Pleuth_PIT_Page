import Image from 'next/image'
import React from 'react'
import upCircleBackground from './images/endCircleImg.png'
import circleBackground from './images/circleBackgroundImg.png'
import Navbar from './Navbar'

type Props = {}

function UseCaseHeader({}: Props) {
  return (
    <header className="w-full h-[55vh] md:h-[64vh] bg-pleuth-accent-light z-40 relative font-serif overflow-hidden flex flex-col">
      {/* Circle layer: full height of header so both circles touch the bottom */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-[27.5%] h-full">
          <div className="relative w-full h-full">
            <Image
              src={upCircleBackground}
              alt=""
              className="object-contain object-top"
              fill
              sizes="27.5vw"
            />
          </div>
        </div>
        {/* <div className="absolute bottom-0 left-0 w-full h-[50%] md:h-[55%] hidden md:block">
          <div className="relative w-full h-full">
            <Image
              src={circleBackground}
              alt=""
              className="object-cover object-bottom"
              fill
              sizes="100vw"
            />
          </div>
        </div> */}
      </div>
      <div className="relative z-10 content-wrap pt-6 pb-2 shrink-0">
        <Navbar header="" product="" industries="" usecase="use case" />
      </div>
      <div className="relative z-5 flex-1 min-h-0 w-full flex justify-center items-center content-wrap py-8 md:py-12">
        <h1 className="text-2xl md:text-3xl font-semibold text-center text-gray-900">
          Applications of Pleuth Robots
        </h1>
      </div>
    </header>
  )
}

export default UseCaseHeader
'use client'
import Link from 'next/link'
import React from 'react'
import Logo from './images/WhatsApp Image 2024-05-10 at 20.42 3.png'
import Image from 'next/image'
import { Button } from './ui/button'
import { MenuIcon, X } from 'lucide-react'
import { useState } from 'react'

type Props = {
  product:String,
  header:String,
  usecase:String,
  industries:String
}

function Navbar({header, product, usecase, industries}: Props) {
  const[mobileNavToggle, setMobileNavToggle] = useState<Boolean>(false)
  const toggelNav = ()=>{
    setMobileNavToggle(!mobileNavToggle)
  }
  return (
    <nav className="bg-white/95 backdrop-blur-sm flex flex-row items-center justify-between px-4 py-3.5 sm:px-5 sm:py-4 min-h-[56px] md:min-h-[60px] rounded-xl font-medium text-base md:text-[15px] shadow-sm border border-white/50">
      <div>
        <Link href="/">
          <Image src={Logo} alt="PLEUTH" className="w-fit h-fit object-cover" />
        </Link>
      </div>

      <div className="hidden flex-row items-center gap-6 md:flex">
        <Link href="/" prefetch={true} className={header ? "text-pleuth-accent underline underline-offset-4 font-semibold" : "hover:text-pleuth-accent transition-colors"}>Home</Link>
        <Link href="/products" prefetch={true} className={product ? "text-pleuth-accent underline underline-offset-4 font-semibold" : "hover:text-pleuth-accent transition-colors"}>Products</Link>
        <Link href="/industries" prefetch={true} className={industries ? "text-pleuth-accent underline underline-offset-4 font-semibold" : "hover:text-pleuth-accent transition-colors"}>Industries</Link>
        <Link href="/useCase" prefetch={true} className={usecase ? "text-pleuth-accent underline underline-offset-4 font-semibold" : "hover:text-pleuth-accent transition-colors"}>Use cases</Link>
      </div>
      <div>
        <Button variant="brand" size="lg" className="hidden md:inline-flex" asChild>
          <Link href="/#schedule-demo">Request Simulation Demo</Link>
        </Button>
      </div>
      <div className="md:hidden">
        <button type="button" onClick={toggelNav} className="p-2 -mr-2" aria-label="Toggle menu">
          <MenuIcon className="w-6 h-6" />
        </button>
        {mobileNavToggle && (
          <div className="fixed inset-0 w-full min-h-screen bg-white z-50 overflow-auto">
            <div className="content-wrap flex flex-row py-5 items-center justify-between bg-white">
              <Image src={Logo} alt="PLEUTH" className="object-cover" />
              <button type="button" onClick={toggelNav} aria-label="Close menu">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="content-wrap flex flex-col py-5 w-full gap-4 bg-white">
              <Link href="/" prefetch={true} onClick={() => setMobileNavToggle(false)} className={`text-lg ${header ? "text-pleuth-accent font-semibold border-b-2 border-pleuth-accent pb-2" : ""}`}>
                Home
              </Link>
              <Link href="/products" prefetch={true} onClick={() => setMobileNavToggle(false)} className={`text-lg ${product ? "text-pleuth-accent font-semibold border-b-2 border-pleuth-accent pb-2" : ""}`}>
                Products
              </Link>
              <Link href="/industries" prefetch={true} onClick={() => setMobileNavToggle(false)} className={`text-lg ${industries ? "text-pleuth-accent font-semibold border-b-2 border-pleuth-accent pb-2" : ""}`}>
                Industries
              </Link>
              <Link href="/useCase" prefetch={true} onClick={() => setMobileNavToggle(false)} className={`text-lg ${usecase ? "text-pleuth-accent font-semibold border-b-2 border-pleuth-accent pb-2" : ""}`}>
                Use cases
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
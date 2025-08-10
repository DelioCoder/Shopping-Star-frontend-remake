
import React from 'react'
import { AppFooter, NavbarComponent } from '@/common/components'
import { AboutSection } from '@/components/home/AboutSection'
import { ProductCard } from '@/components/products/ProductCard'

export default function page() {
  return (
    <div className='grid min-h-dvh gap-4' style={{ gridTemplateRows: 'auto 1fr auto' }}>
      <NavbarComponent />
      <section className='px-8'>
        <AboutSection />
        <div className='grid grid-cols-6'>
          <ProductCard />
        </div>
      </section>
      <AppFooter />
    </div>
  )
}

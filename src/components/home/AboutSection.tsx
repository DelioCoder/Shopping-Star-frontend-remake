import { ShoppingIcon } from '@/common/icons/ShoppingIcon'
import React from 'react'

export const AboutSection = () => {
  return (
    <section className='grid grid-cols-1 md:grid-cols-2 gap-2 p-10'>
        <div className='flex flex-col gap-4'>
            <p className='text-5xl text-stone-700'>Más de 1500 productos</p>
            <p className='text-stone-600'>
                En <strong>Shopping-Star</strong> puedes comprar y vender lo que desees.
            </p>
            <p className='text-stone-600'>
                Agrega nuevas categorías. Rankea las compras. Recibe notificaciones.
            </p>
        </div>
        <div>
            <ShoppingIcon />
        </div>
    </section>
  )
}

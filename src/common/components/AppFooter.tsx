import React from 'react'

export const AppFooter = () => {
  return (
    <footer className='bg-emerald-500 text-white'>
      <div className='flex flex-col justify-center items-center py-8'>
        <p>
          <strong>Shopping-Star</strong> es una tienda digital construida en NodeJS integrada con ReactJS, Express, etc.
        </p>
        <hr className='my-4 h-[1px] bg-white w-[50%]' />
        <p>
          Derechos &#169;CodeMaker
        </p>
      </div>
    </footer>
  )
}

import React from 'react'

const Breadcrums = ({ product }) => {
  if (!product) return null

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 text-sm text-gray-600 flex items-center gap-2">

      <span className="cursor-pointer hover:text-black">
        Home
      </span>

      <span className="text-gray-400">{'>'}</span>

      <span className="cursor-pointer hover:text-black uppercase">
        Shop
      </span>

      <span className="text-gray-400">{'>'}</span>

      <span className="cursor-pointer hover:text-black capitalize">
        {product.category}
      </span>

      <span className="text-gray-400">{'>'}</span>

      <span className="font-semibold text-black">
        {product.name}
      </span>

    </div>
  )
}

export default Breadcrums

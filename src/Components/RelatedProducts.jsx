import React from 'react'
import data_product from '../assets/data'
import Item from './Item'

const RelatedProducts = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-20">

      {/* HEADING */}
      <h1 className="text-3xl font-bold text-center">
        Related Products
      </h1>

      <hr className="w-24 h-1 bg-black mx-auto my-4 border-none" />

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10">
        {data_product.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            new_price={item.new_price}
            old_price={item.old_price}
          />
        ))}
      </div>

    </div>
  )
}

export default RelatedProducts

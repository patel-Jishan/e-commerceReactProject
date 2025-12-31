import React from 'react'
import new_collections from '../assets/Newcollection'
import Item from '../Components/Item'

const NewCollection = () => {
  return (
    <div className="w-full px-6 py-14 bg-white">

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800">
        NEW COLLECTIONS
      </h1>

      <hr className="w-24 h-1 bg-red-500 mx-auto my-4 border-none rounded" />

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
        {new_collections.map((item, i) => (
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

export default NewCollection

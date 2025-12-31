import React from 'react'

const Description = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-16">

      {/* TABS */}
      <div className="flex border-b">
        <div className="px-6 py-3 font-semibold border-b-2 border-black cursor-pointer">
          Description
        </div>
        <div className="px-6 py-3 text-gray-500 cursor-pointer hover:text-black">
          Reviews (135)
        </div>
      </div>

      {/* CONTENT */}
      <div className="mt-6 text-gray-600 leading-relaxed space-y-4">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem vitae quasi quos?
          Natus quas asperiores corporis, excepturi, quaerat ex, sed incidunt vitae assumenda
          illum dolorum amet nemo quam ducimus? Optio?
        </p>

        <p>
          Atque, magni? At quos cumque nihil perspiciatis natus velit magnam dolor perferendis
          ea distinctio placeat, commodi consequatur tempora ipsam expedita officia aperiam.
          Saepe veritatis suscipit, voluptates veniam tenetur provident impedit.
        </p>

        <p>
          Totam natus. Ut quisquam ex provident perspiciatis fugit ad aut illum, fuga natus ea
          voluptate culpa nesciunt. Reprehenderit laborum reiciendis aperiam, tempora eos eius
          nam voluptatibus.
        </p>

        <p>
          Laboriosam, facere temporibus fugit cum voluptatibus, suscipit aperiam tempore
          consectetur excepturi nulla iure doloremque veniam, fugiat officia illo autem ab in!
        </p>
      </div>

    </div>
  )
}

export default Description

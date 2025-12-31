import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { useParams } from 'react-router-dom'
import Breadcrums from '../Components/Breadcrums'
import ProductDisplay from '../Components/ProductDisplay'
import Description from '../Components/Description'
import RelatedProducts from '../Components/RelatedProducts'

const Product = () => {
  const { all_product } = useContext(ShopContext)
  const { productId } = useParams()

  // ✅ FIX: convert productId to number
  const product = all_product.find(
    (e) => e.id === Number(productId)
  )

  // ✅ SAFETY CHECK
  if (!product) {
    return (
      <div className="text-center mt-20 text-xl font-semibold">
        Product Not Found
      </div>
    )
  }

  return (
    <div>
      <Breadcrums product={product} />
      <ProductDisplay product={product} />
      <Description/>
      <RelatedProducts/>
    </div>
  )
}

export default Product

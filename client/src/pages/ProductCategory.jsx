import React from 'react'
import { useAppContext } from '../context/AppContext'
import { useParams } from 'react-router-dom'
import { categories } from '../assets/assets'
import ProductCard from '../components/ProductCard'

const ProductCategory = () => {

  const { products } = useAppContext()
  const { category } = useParams()

  const searchCategory = categories.find(
    (item) => item.path.toLowerCase() === category
  )

  const filteredProducts = products.filter(
    (product) => product.category?.toLowerCase() === category
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white pt-16 sm:pt-20 px-3 sm:px-4 md:px-8">

      {/* 🔹 Sticky Header */}
      {searchCategory && (
        <div className="sticky top-16 z-10 bg-gray-950/80 backdrop-blur-md border-b border-gray-800 mb-6">

          <div className="max-w-screen-xl mx-auto py-4">

            <h1 className="text-lg sm:text-2xl md:text-3xl font-semibold capitalize flex items-center gap-2">
              🍽 {searchCategory.text}
            </h1>

            <div className="w-12 sm:w-16 h-[2px] bg-gray-700 mt-2 rounded"></div>

          </div>
        </div>
      )}

      {/* 🔹 Products */}
      <div className="max-w-screen-xl mx-auto">

        {filteredProducts.length > 0 ? (
          
          <div className="
            grid 
            grid-cols-2 
            sm:grid-cols-2 
            md:grid-cols-3 
            lg:grid-cols-4 
            xl:grid-cols-5 
            gap-3 sm:gap-4 md:gap-5
          ">

            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <ProductCard product={product} />
              </div>
            ))}

          </div>

        ) : (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">

            <p className="text-lg sm:text-xl text-gray-400">
              No dishes found 🍽
            </p>

            <p className="text-sm text-gray-500 mt-2">
              Try another category or explore menu
            </p>

          </div>
        )}

      </div>

    </div>
  )
}

export default ProductCategory
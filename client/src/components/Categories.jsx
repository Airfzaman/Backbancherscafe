import React from 'react'
import { categories } from '../assets/assets'
import { useAppContext } from '../context/AppContext'

const Categories = () => {
  const { navigate } = useAppContext()

  return (
    <div className='mt-16 px-4 md:px-8'>

      {/* Title */}
      <p className='text-2xl md:text-3xl font-semibold text-gray-200'>
        Explore Categories
      </p>

      {/* Grid */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 mt-8 gap-6'>

        {categories.map((category, index) => (
          <div
            key={index}
            onClick={() => {
              navigate(`/menu/${category.path.toLowerCase()}`)
              window.scrollTo(0, 0)
            }}
            className='flex flex-col items-center cursor-pointer group'
          >

            {/* Card (Image Box) */}
            <div className='w-36 h-40 bg-gray-800 border border-gray-700 rounded-xl overflow-hidden 
group-hover:scale-105 transition-all duration-300 shadow-sm'>

  <img
    src={category.image}
    alt={category.text}
    className='w-full h-full object-cover'
  />

</div>

            {/* Text */}
            <p className='mt-3 text-sm font-medium text-gray-300 group-hover:text-white transition'>
              {category.text}
            </p>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Categories
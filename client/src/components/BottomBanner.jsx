import React from 'react'
import { assets, features } from '../assets/assets'

const BottomBanner = () => {
  return (
    <div className='relative mt-24'>

      {/* Background Image with Dark Overlay */}
      <div className="relative">
        <img 
          src={assets.bottom_banner_image} 
          alt="banner" 
          className='w-full hidden md:block object-cover'
        />
        <img 
          src={assets.bottom_banner_image_sm} 
          alt="banner" 
          className='w-full md:hidden object-cover'
        />

        {/* Dark overlay for premium look */}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className='absolute inset-0 flex flex-col items-center md:items-end md:justify-center px-6 md:px-16 lg:px-24'>
        
        <div className='bg-gray-900/80 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-xl max-w-lg'>

          <h1 className='text-2xl md:text-3xl font-semibold text-white mb-6'>
            Why Choose Backbenchers Cafe?
          </h1>

          {features.map((feature, index) => (
            <div key={index} className='flex items-start gap-4 mt-4'>
              
              {/* Icon */}
              <div className="bg-gray-800 p-2 rounded-lg">
                <img 
                  src={feature.icon} 
                  alt={feature.title} 
                  className='md:w-8 w-7'
                />
              </div>

              {/* Text */}
              <div>
                <h3 className='text-lg md:text-xl font-semibold text-white'>
                  {feature.title}
                </h3>
                <p className='text-gray-400 text-xs md:text-sm leading-relaxed'>
                  {feature.description}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  )
}

export default BottomBanner

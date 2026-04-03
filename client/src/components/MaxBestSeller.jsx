import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { useAppContext } from '../context/AppContext';

const BestSeller = () => {
  const { products } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Update filtered products based on search
  // useEffect(() => {
  //   const topProducts = products.filter((product) => product.inStock).slice(0, 5);
  //   if (searchTerm.trim()) {
  //     setFilteredProducts(
  //       topProducts.filter((product) =>
  //         product.name.toLowerCase().includes(searchTerm.toLowerCase())
  //       )
  //     );
  //   } else {
  //     setFilteredProducts(topProducts);
  //   }
  // }, [searchTerm, products]);
useEffect(() => {
    // Top 5 regardless of stock
    const bestSellers = products.slice(0, 5);
    const filtered = searchTerm.trim()
      ? bestSellers.filter((product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : bestSellers;
    setFilteredProducts(filtered);
  }, [products, searchTerm]);

  return (
    <div className="mt-12  sm:px-5 md:px-2 lg:px-2">
      <div className="flex flex-col lg:flex-start sm:flex-row sm:items-center gap-4">
        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-800 text-center sm:text-left">
          Best Sellers
        </p>
        <input
          type="text"
          placeholder="Search vegetables here...."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded-md px-4 py-2 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-6 mt-6">
        {filteredProducts.map((product, index) => (
          <div
            key={index}
            className="transform transition-transform hover:scale-[1.02] duration-200"
          >
            <ProductCard key={product._id} product={product} from="MaxSeller" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSeller;

import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { useAppContext } from '../context/AppContext';

const BestSeller = () => {
  const { products } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    // 👉 you can later replace this with real "bestseller" logic
    const best = products;

    const searched = searchTerm.trim()
      ? best.filter((p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : best;

    setFilteredProducts(searched);
  }, [products, searchTerm]);

  const visibleProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, 6);

  return (
    <section className="bg-gray-950 text-white py-12 px-4 md:px-8">

      {/* 🔹 Header */}
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">

        <div>
          <h2 className="text-2xl md:text-3xl font-semibold">
            🔥 Best Sellers
          </h2>
          <div className="w-16 h-[2px] bg-gray-600 mt-2 rounded"></div>
        </div>

        {/* 🔍 Search */}
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg text-sm w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-gray-600"
        />
      </div>

      {/* 🔹 Products Grid */}
      <div className="max-w-screen-xl mx-auto mt-8">
        {visibleProducts.length === 0 ? (
          <p className="text-center text-gray-400 mt-10">
            No dishes found 🍽
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {visibleProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* 🔹 Show More / Less */}
      {filteredProducts.length > 5 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2 text-sm font-medium border border-gray-600 rounded-lg 
            hover:bg-gray-800 transition"
          >
            {showAll ? 'Show Less' : 'Show More'}
          </button>
        </div>
      )}

    </section>
  );
};

export default BestSeller;
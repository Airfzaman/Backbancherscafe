import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import Helmet from 'react-helmet';

const AllProducts = () => {
  const { products, searchQuery } = useAppContext();
  const [filteredProducts, setFilteredProducts] = useState([]);

  const data = products?.length ? products : [];

  useEffect(() => {
    if (searchQuery?.trim()) {
      setFilteredProducts(
        data.filter((product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredProducts(data);
    }
  }, [data, searchQuery]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white pt-24 px-4 md:px-8">

      {/* SEO */}
      <Helmet>
        <title>Menu | Restaurant</title>
        <meta name="description" content="Browse delicious dishes from our menu." />
      </Helmet>

      {/* Heading */}
      <section className="max-w-screen-xl mx-auto mb-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-wide">
              🍽 All Dishes
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Explore our delicious menu curated for you
            </p>
            <div className="w-20 h-[2px] bg-gray-600 mt-3 rounded-full"></div>
          </div>

          {/* Result count */}
          <span className="text-gray-400 text-sm">
            {filteredProducts.length} items
          </span>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-screen-xl mx-auto">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-center">
            <div className="bg-gray-800/60 backdrop-blur-md px-6 py-6 rounded-xl border border-gray-700">
              <p className="text-lg font-medium">No dishes found 🍽</p>
              <p className="text-gray-400 text-sm mt-1">
                Try searching something else
              </p>
            </div>
          </div>
        ) : (
          <div className="grid 
            grid-cols-2 
            sm:grid-cols-2 
            md:grid-cols-3 
            lg:grid-cols-4 
            xl:grid-cols-5 
            gap-6"
          >
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="transition-all duration-300 hover:scale-[1.03]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>

    </main>
  );
};

export default AllProducts;
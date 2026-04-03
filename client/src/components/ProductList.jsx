import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  return (
    <div className="min-h-screen bg-gray-950 text-white py-8 px-4 md:px-8">

      <div className="max-w-screen-xl mx-auto">

        {/* 🔹 Heading (optional but premium) */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-6">
          🍽 Our Menu
        </h2>

        {/* 🛒 Product Grid */}
        {products.length === 0 ? (
          <p className="text-center text-gray-400 mt-20">
            No dishes found 🍽
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {products.map((product) => (
              <div
                key={product._id}
                className="transition-transform duration-200 hover:scale-[1.02]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductList;
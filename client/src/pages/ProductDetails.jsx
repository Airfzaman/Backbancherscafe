import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { Helmet } from "react-helmet";
import { Share2 } from "lucide-react";

const ProductDetails = () => {
  const { products, navigate, currency = "₹", addToCart } = useAppContext();
  const { id } = useParams();

  const [relatedProducts, setRelatedProducts] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);

  // ✅ NEW: selected variant
  const [selectedVariant, setSelectedVariant] = useState(null);

  const product = products.find(
    (item) => item._id?.toString() === id
  );

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        Product not found ❌
      </div>
    );
  }

  useEffect(() => {
    if (product?.image?.[0]) {
      setThumbnail(product.image[0]);
    }

    // ✅ set default variant
    if (product?.variants?.length) {
      setSelectedVariant(product.variants[0]);
    }
  }, [product]);

  useEffect(() => {
    const related = products
      .filter(
        (item) =>
          item.category === product.category &&
          item._id !== product._id
      )
      .slice(0, 5);

    setRelatedProducts(related);
  }, [products, product]);

  return (
    <>
      <Helmet>
        <title>{product.name} | Restaurant</title>
      </Helmet>

      <div className="bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white min-h-screen px-4 sm:px-6 md:px-10 pt-20 sm:pt-24">

        {/* Breadcrumb */}
        <nav className="text-xs sm:text-sm text-gray-400 mb-4 sm:mb-6">
          <Link to="/" className="hover:text-white">Home</Link> /
          <Link to="/menu" className="ml-1 hover:text-white">Menu</Link> /
          <span className="ml-1 text-white">{product.name}</span>
        </nav>

        {/* Main */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">

          {/* Images */}
          <div className="flex flex-col sm:flex-row gap-4">

            <div className="flex sm:flex-col gap-2 sm:gap-3 order-2 sm:order-1 overflow-x-auto sm:overflow-visible">
              {product.image.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setThumbnail(img)}
                  className={`min-w-[60px] w-16 h-16 sm:w-20 sm:h-20 rounded-lg border cursor-pointer overflow-hidden
                  ${thumbnail === img ? "border-white" : "border-gray-700"}`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <div className="relative flex-1 order-1 sm:order-2">
              <button className="absolute top-2 right-2 bg-gray-800 p-2 rounded-full hover:bg-gray-700">
                <Share2 size={16} />
              </button>

              <div className="w-full aspect-square bg-gray-900 rounded-xl border border-gray-700 flex items-center justify-center">
                <img
                  src={thumbnail}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between">

            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold">
                {product.name}
              </h1>

              {/* ✅ UPDATED PRICE */}
              <div className="mt-4 sm:mt-6">
                <p className="text-gray-500 line-through text-sm sm:text-base">
                  {currency}{selectedVariant?.price}
                </p>
                <p className="text-2xl sm:text-3xl font-semibold">
                  {currency}{selectedVariant?.offerPrice}
                </p>
              </div>

              {/* ✅ NEW VARIANT SELECTOR */}
              <div className="mt-4 flex flex-wrap gap-2">
                {product.variants?.map((variant, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-4 py-2 rounded-lg text-sm border transition
                    ${
                      selectedVariant?.label === variant.label
                        ? "bg-white text-black border-white"
                        : "bg-gray-800 text-white border-gray-700"
                    }`}
                  >
                    {variant.label}
                  </button>
                ))}
              </div>

              {/* Description */}
              <ul className="mt-4 sm:mt-6 text-gray-400 text-sm space-y-1 list-disc ml-5">
                {product.description?.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-6 sm:mt-10">
              <button
                onClick={() => addToCart(product._id, selectedVariant, 1)}
                className="w-full py-3 bg-gray-800 hover:bg-gray-700 rounded-lg"
              >
                Add to Cart
              </button>

              <button
                onClick={() => {
                  addToCart(product._id, selectedVariant, 1);
                  navigate("/cart");
                }}
                className="w-full py-3 bg-white text-black rounded-lg"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-16 sm:mt-24 max-w-6xl mx-auto">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4 sm:mb-6">
            Related Dishes
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </div>

      </div>
    </>
  );
};

export default ProductDetails;
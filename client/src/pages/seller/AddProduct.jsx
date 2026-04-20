
import React, { useState } from 'react';
import { assets, categories } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const AddProduct = () => {
  const [files, setFiles] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');

  // 🔥 NEW: Variants
  const [variants, setVariants] = useState([
    { label: "", price: "", offerPrice: "" }
  ]);

  // const [isVeg, setIsVeg] = useState(false);
  const [foodType, setFoodType] = useState("veg");
  // "veg" | "non-veg" | "drink"
  const [isBestSeller, setIsBestSeller] = useState(false);

  const { axios } = useAppContext();

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!name || !category || !files.length) {
      return toast.error('Fill all required fields');
    }

    if (variants.some(v => !v.label || !v.price)) {
      return toast.error("Fill all variant fields");
    }

    try {
      // const productData = {
      //   name,
      //   description: description.split('\n'),
      //   category,
      //   variants: variants.map(v => ({
      //     label: v.label,
      //     price: Number(v.price),
      //     offerPrice: Number(v.offerPrice || v.price),
      //   })),
      //   isVeg,
      //   isBestSeller,
      // };
      const productData = {
        name,
        description: description.split('\n'),
        category,
        variants: variants.map(v => ({
          label: v.label,
          price: Number(v.price),
          offerPrice: Number(v.offerPrice || v.price),
        })),
        foodType,
        isBestSeller,
      };

      const formData = new FormData();
      formData.append('productData', JSON.stringify(productData));

      files.forEach(file => {
        if (file) formData.append('images', file);
      });

      const { data } = await axios.post('/api/product/add', formData);

      if (data.success) {
        toast.success('Product Added Successfully 🎉');

        // reset
        setName('');
        setDescription('');
        setCategory('');
        setFiles([]);
        // setIsVeg(false);
        setFoodType("veg");
        setIsBestSeller(false);
        setVariants([{ label: "", price: "", offerPrice: "" }]);

      } else {
        toast.error(data.message);
      }

    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-gray-200 p-6">

      <form onSubmit={onSubmitHandler} className="max-w-2xl mx-auto space-y-6 bg-gray-900/60 backdrop-blur-md p-6 rounded-xl border border-gray-800">

        <h2 className="text-2xl font-semibold">🍽 Add Menu Item</h2>

        {/* Images */}
        <div>
          <p className="mb-2 text-sm text-gray-400">Upload Images</p>
          <div className="flex gap-3 flex-wrap">
            {[0, 1, 2, 3].map((i) => (
              <label key={i}>
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    const updated = [...files];
                    updated[i] = e.target.files[0];
                    setFiles(updated);
                  }}
                />
                <img
                  src={files[i] ? URL.createObjectURL(files[i]) : assets.upload_area}
                  className="w-20 h-20 object-cover rounded-lg border border-gray-700 cursor-pointer hover:opacity-80"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Name */}
        <div>
          <p className="text-sm mb-1 text-gray-400">Dish Name</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg outline-none focus:border-gray-500"
          />
        </div>

        {/* Category */}
        <div>
          <p className="text-sm mb-1 text-gray-400">Category</p>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg"
          >
            <option value="">Select Category</option>
            {categories.map((c, i) => (
              <option key={i} value={c.path}>{c.path}</option>
            ))}
          </select>
        </div>

        {/* 🔥 Variants */}
        <div>
          <p className="text-sm mb-2 text-gray-400">Variants</p>

          {variants.map((v, i) => (
            <div key={i} className="grid grid-cols-3 gap-2 mb-2">

              <input
                placeholder="Size (Small)"
                value={v.label}
                onChange={(e) => {
                  const updated = [...variants];
                  updated[i].label = e.target.value;
                  setVariants(updated);
                }}
                className="bg-gray-800 border border-gray-700 px-3 py-2 rounded"
              />

              <input
                type="number"
                placeholder="Price"
                value={v.price}
                onChange={(e) => {
                  const updated = [...variants];
                  updated[i].price = e.target.value;
                  setVariants(updated);
                }}
                className="bg-gray-800 border border-gray-700 px-3 py-2 rounded"
              />

              <input
                type="number"
                placeholder="Offer Price"
                value={v.offerPrice}
                onChange={(e) => {
                  const updated = [...variants];
                  updated[i].offerPrice = e.target.value;
                  setVariants(updated);
                }}
                className="bg-gray-800 border border-gray-700 px-3 py-2 rounded"
              />

            </div>
          ))}

          <button
            type="button"
            onClick={() =>
              setVariants([...variants, { label: "", price: "", offerPrice: "" }])
            }
            className="text-sm text-blue-400 mt-2"
          >
            + Add Variant
          </button>
        </div>

        {/* Toggles */}
        {/* <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isVeg}
              onChange={() => setIsVeg(!isVeg)}
            />
            Veg 🌱
          </label>
          <p className="text-sm mb-1 text-gray-400">Food Type</p>
          <select
            value={foodType}
            onChange={(e) => setFoodType(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg"
          >
            <option value="veg">Veg 🌱</option>
            <option value="non-veg">Non-Veg 🍗</option>
            <option value="drink">Drink 🥤</option>
          </select>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isBestSeller}
              onChange={() => setIsBestSeller(!isBestSeller)}
            />
            Bestseller 🔥
          </label>
        </div> */}
        {/* Food Type */}
        <div>
          <p className="text-sm mb-1 text-gray-400">Food Type</p>
          <select
            value={foodType}
            onChange={(e) => setFoodType(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg"
          >
            <option value="veg">Veg 🌱</option>
            <option value="non-veg">Non-Veg 🍗</option>
            <option value="drink">Drink 🥤</option>
          </select>
        </div>

        {/* Bestseller */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isBestSeller}
            onChange={() => setIsBestSeller(!isBestSeller)}
          />
          Bestseller 🔥
        </label>

        {/* Description */}
        <div>
          <p className="text-sm mb-1 text-gray-400">Description</p>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write each line as bullet..."
            className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg"
          />
        </div>

        {/* Button */}
        <button className="w-full bg-white text-black hover:bg-gray-200 py-3 rounded-lg font-medium transition">
          Add Product
        </button>

      </form>
    </div>
  );
};

export default AddProduct;

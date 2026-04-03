// import React, { useState } from 'react';
// import { useAppContext } from '../../context/AppContext';
// import toast from 'react-hot-toast';

// const ProductList = () => {
//   const { products, axios, fetchProducts, currency } = useAppContext();
//   const [expandedProduct, setExpandedProduct] = useState(null);
//   const [viewMode, setViewMode] = useState('retail');
//   const [editState, setEditState] = useState({});
//   const [search, setSearch] = useState('');

//   const toggleExpand = (id) => {
//     setExpandedProduct((prev) => (prev === id ? null : id));
//     setEditState({});
//     setViewMode('retail');
//   };

//   const toggleStock = async (id, inStock) => {
//     try {
//       const { data } = await axios.post('/api/product/stock', { id, inStock });
//       if (data.success) {
//         toast.success(data.message);
//         fetchProducts();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   const handleInputChange = (productId, index, field, value) => {
//     setEditState((prev) => ({
//       ...prev,
//       [productId]: {
//         ...prev[productId],
//         [index]: {
//           ...prev[productId]?.[index],
//           [field]: value,
//         },
//       },
//     }));
//   };

//   const saveChanges = async (productId, units, type) => {
//     const updates = editState[productId] || {};
//     const updatedUnits = [...units];

//     Object.entries(updates).forEach(([i, changes]) => {
//       const idx = Number(i);
//       const rawPrice = changes.price ?? updatedUnits[idx].price;
//       const rawSellingPrice = changes.sellingPrice ?? updatedUnits[idx].sellingPrice;

//       const price = parseFloat(rawPrice);
//       const sellingPrice = parseFloat(rawSellingPrice);

//       if (isNaN(price) || isNaN(sellingPrice)) return;

//       const discount = +(price - sellingPrice).toFixed(2);
//       const discountPercent = +((discount / price) * 100).toFixed(2);

//       updatedUnits[idx] = {
//         ...updatedUnits[idx],
//         ...changes,
//         price,
//         sellingPrice,
//         discount,
//         discountPercent,
//       };
//     });

//     try {
//       const { data } = await axios.post('/api/product/update-units', {
//         id: productId,
//         type,
//         updatedUnits,
//       });

//       if (data.success) {
//         toast.success('Updated successfully');
//         fetchProducts();
//         setEditState({});
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   const deleteUnit = async (productId, label, type) => {
//     if (!window.confirm('Are you sure you want to delete this unit permanently?')) return;

//     try {
//       const { data } = await axios.post('/api/product/delete-unit', {
//         id: productId,
//         type,
//         label,
//       });
//       if (data.success) {
//         toast.success('Unit deleted');
//         fetchProducts();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   const filteredProducts = products.filter((p) =>
//     p.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="h-screen flex flex-col">
//       {/* Static Header */}
//       <div className="bg-white shadow z-10 p-4 sticky top-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <h2 className="text-xl font-semibold">Product Management</h2>
//         <input
//           type="text"
//           placeholder="Search product..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border px-3 py-2 rounded w-full md:w-80"
//         />
//       </div>

//       {/* Scrollable Product List */}
//       <div className="overflow-y-auto flex-1 p-4 space-y-6">
//         {filteredProducts.map((product) => (
//           <div key={product._id} className="border border-gray-300 rounded-lg shadow-sm">
//             <div className="flex items-center justify-between p-4 bg-gray-50 rounded-t-md flex-wrap gap-4">
//               <div className="flex items-center gap-4">
//                 <img
//                   src={product.images?.[0] || product.image?.[0]}
//                   alt="Product"
//                   className="w-14 h-14 rounded object-cover border"
//                 />
//                 <div>
//                   <h3 className="text-lg font-semibold">{product.name}</h3>
//                   <p className="text-sm text-gray-500">{product.category}</p>
//                   <p className="text-sm font-medium">Selling Price: {currency}{product.offerPrice}</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-4">
//                 <label className="relative inline-flex items-center cursor-pointer text-gray-900">
//                   <input
//                     onChange={(e) => toggleStock(product._id, e.target.checked)}
//                     checked={!!product.inStock}
//                     type="checkbox"
//                     className="sr-only peer"
//                   />
//                   <div className="w-12 h-6 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200" />
//                   <span className="dot absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-6" />
//                 </label>
//                 <button
//                   onClick={() => toggleExpand(product._id)}
//                   className="text-blue-600 font-medium underline cursor-pointer"
//                 >
//                   {expandedProduct === product._id ? 'Hide' : 'Manage'}
//                 </button>
//               </div>
//             </div>

//             {expandedProduct === product._id && (
//               <div className="p-4 space-y-4">
//                 <div className="flex items-center gap-4 flex-wrap">
//                   <label className="text-sm font-medium">View Mode:</label>
//                   <select
//                     className="border px-3 py-1 rounded"
//                     value={viewMode}
//                     onChange={(e) => setViewMode(e.target.value)}
//                   >
//                     <option value="retail">Retail Units</option>
//                     <option value="bulk">Bulk Units</option>
//                   </select>
//                 </div>

//                 <div className="overflow-auto">
//                   <table className="min-w-full border text-sm">
//                     <thead>
//                       <tr className="bg-gray-100">
//                         <th className="border p-2 text-left">Unit</th>
//                         <th className="border p-2 text-left">Price (₹)</th>
//                         <th className="border p-2 text-left">Selling Price</th>
//                         <th className="border p-2 text-left">Discount ₹</th>
//                         <th className="border p-2 text-left">Discount %</th>
//                         <th className="border p-2 text-left">Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {(viewMode === 'retail' ? product.retailUnits : product.bulkUnits).map((unit, index) => {
//                         const state = editState[product._id]?.[index] || {};
//                         const priceStr = state.price ?? unit.price.toString();
//                         const sellingPriceStr = state.sellingPrice ?? unit.sellingPrice.toString();

//                         const price = parseFloat(priceStr);
//                         const sellingPrice = parseFloat(sellingPriceStr);
//                         const discount = isNaN(price) || isNaN(sellingPrice) ? 0 : price - sellingPrice;
//                         const discountPercent = isNaN(price) || price === 0 ? 0 : (discount / price) * 100;

//                         return (
//                           <tr key={index} className="border-t">
//                             <td className="p-2">{unit.label}</td>
//                             <td className="p-2">
//                               <input
//                                 type="text"
//                                 value={priceStr}
//                                 className="w-20 border rounded px-2 py-1"
//                                 onChange={(e) =>
//                                   handleInputChange(product._id, index, 'price', e.target.value)
//                                 }
//                               />
//                             </td>
//                             <td className="p-2">
//                               <input
//                                 type="text"
//                                 value={sellingPriceStr}
//                                 className="w-20 border rounded px-2 py-1"
//                                 onChange={(e) =>
//                                   handleInputChange(product._id, index, 'sellingPrice', e.target.value)
//                                 }
//                               />
//                             </td>
//                             <td className="p-2">₹{discount.toFixed(2)}</td>
//                             <td className="p-2">{isFinite(discountPercent) ? discountPercent.toFixed(2) : '0.00'}%</td>
//                             <td className="p-2">
//                               <button
//                                 // onClick={() => deleteUnit(product._id, label, viewMode)}
//                                 // className="text-red-600 text-sm underline"
//                                 onClick={() => deleteUnit(product._id, unit.label, viewMode)}

//                               >
//                                 Delete
//                               </button>
//                             </td>
//                           </tr>
//                         );
//                       })}
//                     </tbody>
//                   </table>
//                 </div>

//                 <div className="flex gap-4 mt-4 flex-wrap">
//                   <button
//                     onClick={() =>
//                       saveChanges(
//                         product._id,
//                         viewMode === 'retail' ? product.retailUnits : product.bulkUnits,
//                         viewMode
//                       )
//                     }
//                     className="px-4 py-2 bg-green-600 text-white rounded"
//                   >
//                     Save {viewMode} Units
//                   </button>
//                   <button
//                     onClick={() => {
//                       setEditState({});
//                       toast.success('Reset changes');
//                     }}
//                     className="px-4 py-2 bg-gray-200 text-black rounded"
//                   >
//                     Reset
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductList;



// import React, { useState } from 'react';
// import { useAppContext } from '../../context/AppContext';
// import toast from 'react-hot-toast';

// const ProductList = () => {
//   const { products, axios, fetchProducts, currency } = useAppContext();
//   const [expandedProduct, setExpandedProduct] = useState(null);
//   const [viewMode, setViewMode] = useState('retail');
//   const [editState, setEditState] = useState({});
//   const [search, setSearch] = useState('');

//   const toggleExpand = (id) => {
//     setExpandedProduct((prev) => (prev === id ? null : id));
//     setEditState({});
//     setViewMode('retail');
//   };

//   const toggleStock = async (id, inStock) => {
//     try {
//       const { data } = await axios.post('/api/product/stock', { id, inStock });
//       if (data.success) {
//         toast.success(data.message);
//         fetchProducts();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   const handleInputChange = (productId, index, field, value) => {
//     setEditState((prev) => ({
//       ...prev,
//       [productId]: {
//         ...prev[productId],
//         [index]: {
//           ...prev[productId]?.[index],
//           [field]: value,
//         },
//       },
//     }));
//   };

//   const saveChanges = async (productId, units, type) => {
//     const updates = editState[productId] || {};
//     const updatedUnits = [...units];

//     Object.entries(updates).forEach(([i, changes]) => {
//       const idx = Number(i);
//       const rawPrice = changes.price ?? updatedUnits[idx].price;
//       const rawSellingPrice = changes.sellingPrice ?? updatedUnits[idx].sellingPrice;

//       const price = parseFloat(rawPrice);
//       const sellingPrice = parseFloat(rawSellingPrice);

//       if (isNaN(price) || isNaN(sellingPrice)) return;

//       const discount = +(price - sellingPrice).toFixed(2);
//       const discountPercent = +((discount / price) * 100).toFixed(2);

//       updatedUnits[idx] = {
//         ...updatedUnits[idx],
//         ...changes,
//         price,
//         sellingPrice,
//         discount,
//         discountPercent,
//       };
//     });

//     try {
//       const { data } = await axios.post('/api/product/update-units', {
//         id: productId,
//         type,
//         updatedUnits,
//       });

//       if (data.success) {
//         toast.success('Updated successfully');
//         fetchProducts();
//         setEditState({});
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   const deleteUnit = async (productId, label, type) => {
//     if (!window.confirm('Are you sure you want to delete this unit permanently?')) return;

//     try {
//       const { data } = await axios.post('/api/product/delete-unit', {
//         id: productId,
//         type,
//         label,
//       });
//       if (data.success) {
//         toast.success('Unit deleted');
//         fetchProducts();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   const filteredProducts = products.filter((p) =>
//     p.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="h-screen flex flex-col">
//       <div className="bg-white shadow z-10 p-4 sticky top-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <h2 className="text-xl font-semibold">Product Management</h2>
//         <input
//           type="text"
//           placeholder="Search product..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border px-3 py-2 rounded w-full md:w-80"
//         />
//       </div>

//       <div className="overflow-y-auto flex-1 p-4 space-y-6">
//         {filteredProducts.map((product) => (
//           <div
//             key={product._id}
//             className={`border border-gray-300 rounded-lg shadow-sm ${!product.inStock ? 'opacity-70' : ''}`}
//           >
//             <div className="flex items-center justify-between p-4 bg-gray-50 rounded-t-md flex-wrap gap-4">
//               <div className="flex items-center gap-4 relative">
//                 <div className="relative">
//                   <img
//                     src={product.images?.[0] || product.image?.[0]}
//                     alt="Product"
//                     className="w-14 h-14 rounded object-cover border"
//                   />
//                   {!product.inStock && (
//                     <div className="absolute top-0 left-0 bg-red-600 text-white text-[10px] px-2 py-0.5 rounded-br">
//                       Out of Stock
//                     </div>
//                   )}
//                 </div>
//                 <div>
//                   <h3 className="text-lg font-semibold">{product.name}</h3>
//                   <p className="text-sm text-gray-500">{product.category}</p>
//                   <p className="text-sm font-medium">Selling Price: {currency}{product.offerPrice}</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-4">
//                 <label className="relative inline-flex items-center cursor-pointer text-gray-900">
//                   <input
//                     onChange={(e) => toggleStock(product._id, e.target.checked)}
//                     checked={!!product.inStock}
//                     type="checkbox"
//                     className="sr-only peer"
//                   />
//                   <div className="w-12 h-6 bg-slate-300 rounded-full peer peer-checked:bg-blue-600 transition-colors duration-200" />
//                   <span className="dot absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-6" />
//                 </label>
//                 <button
//                   onClick={() => toggleExpand(product._id)}
//                   className="text-blue-600 font-medium underline cursor-pointer"
//                 >
//                   {expandedProduct === product._id ? 'Hide' : 'Manage'}
//                 </button>
//               </div>
//             </div>

//             {expandedProduct === product._id && (
//               <div className="p-4 space-y-4">
//                 <div className="flex items-center gap-4 flex-wrap">
//                   <label className="text-sm font-medium">View Mode:</label>
//                   <select
//                     className="border px-3 py-1 rounded"
//                     value={viewMode}
//                     onChange={(e) => setViewMode(e.target.value)}
//                   >
//                     <option value="retail">Retail Units</option>
//                     <option value="bulk">Bulk Units</option>
//                   </select>
//                 </div>

//                 <div className="overflow-auto">
//                   <table className="min-w-full border text-sm">
//                     <thead>
//                       <tr className="bg-gray-100">
//                         <th className="border p-2 text-left">Unit</th>
//                         <th className="border p-2 text-left">Price (₹)</th>
//                         <th className="border p-2 text-left">Selling Price</th>
//                         <th className="border p-2 text-left">Discount ₹</th>
//                         <th className="border p-2 text-left">Discount %</th>
//                         <th className="border p-2 text-left">Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {(viewMode === 'retail' ? product.retailUnits : product.bulkUnits).map((unit, index) => {
//                         const state = editState[product._id]?.[index] || {};
//                         const priceStr = state.price ?? unit.price.toString();
//                         const sellingPriceStr = state.sellingPrice ?? unit.sellingPrice.toString();

//                         const price = parseFloat(priceStr);
//                         const sellingPrice = parseFloat(sellingPriceStr);
//                         const discount = isNaN(price) || isNaN(sellingPrice) ? 0 : price - sellingPrice;
//                         const discountPercent = isNaN(price) || price === 0 ? 0 : (discount / price) * 100;

//                         return (
//                           <tr key={index} className="border-t">
//                             <td className="p-2">{unit.label}</td>
//                             <td className="p-2">
//                               <input
//                                 type="text"
//                                 value={priceStr}
//                                 className="w-20 border rounded px-2 py-1"
//                                 onChange={(e) =>
//                                   handleInputChange(product._id, index, 'price', e.target.value)
//                                 }
//                               />
//                             </td>
//                             <td className="p-2">
//                               <input
//                                 type="text"
//                                 value={sellingPriceStr}
//                                 className="w-20 border rounded px-2 py-1"
//                                 onChange={(e) =>
//                                   handleInputChange(product._id, index, 'sellingPrice', e.target.value)
//                                 }
//                               />
//                             </td>
//                             <td className="p-2">₹{discount.toFixed(2)}</td>
//                             <td className="p-2">{isFinite(discountPercent) ? discountPercent.toFixed(2) : '0.00'}%</td>
//                             <td className="p-2">
//                               <button
//                                 onClick={() => deleteUnit(product._id, unit.label, viewMode)}
//                                 className="text-red-600 text-sm underline"
//                               >
//                                 Delete
//                               </button>
//                             </td>
//                           </tr>
//                         );
//                       })}
//                     </tbody>
//                   </table>
//                 </div>

//                 <div className="flex gap-4 mt-4 flex-wrap">
//                   <button
//                     onClick={() =>
//                       saveChanges(
//                         product._id,
//                         viewMode === 'retail' ? product.retailUnits : product.bulkUnits,
//                         viewMode
//                       )
//                     }
//                     className="px-4 py-2 bg-green-600 text-white rounded"
//                   >
//                     Save {viewMode} Units
//                   </button>
//                   <button
//                     onClick={() => {
//                       setEditState({});
//                       toast.success('Reset changes');
//                     }}
//                     className="px-4 py-2 bg-gray-200 text-black rounded"
//                   >
//                     Reset
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductList;


// import React, { useState } from 'react';
// import { useAppContext } from '../../context/AppContext';
// import toast from 'react-hot-toast';

// const ProductList = () => {
//   const { products, axios, fetchProducts, currency } = useAppContext();
//   const [search, setSearch] = useState('');

//   // 🔥 Toggle Stock
//   const toggleStock = async (id, inStock) => {
//     try {
//       const { data } = await axios.post('/api/product/stock', { id, inStock });

//       if (data.success) {
//         toast.success('Stock updated');
//         fetchProducts();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   // 🔥 Delete Product
//   const deleteProduct = async (id) => {
//     if (!window.confirm("Delete this product?")) return;

//     try {
//       const { data } = await axios.delete(`/api/product/${id}`);

//       if (data.success) {
//         toast.success('Product deleted');
//         fetchProducts();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   const filteredProducts = products.filter((p) =>
//     p.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-gray-950 text-white p-4">

//       {/* Header */}
//       <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
//         <h2 className="text-2xl font-semibold">🍽 Product Management</h2>

//         <input
//           type="text"
//           placeholder="Search product..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="bg-gray-800 border border-gray-700 px-4 py-2 rounded w-full md:w-80"
//         />
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full text-sm border border-gray-800">

//           <thead className="bg-gray-800">
//             <tr>
//               <th className="p-3 text-left">Image</th>
//               <th className="p-3 text-left">Name</th>
//               <th className="p-3 text-left">Category</th>
//               <th className="p-3 text-left">Price</th>
//               <th className="p-3 text-left">Stock</th>
//               <th className="p-3 text-left">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredProducts.map((product) => (
//               <tr key={product._id} className="border-t border-gray-800">

//                 {/* Image */}
//                 <td className="p-3">
//                   <img
//                     src={product.image?.[0]}
//                     className="w-12 h-12 rounded object-cover"
//                   />
//                 </td>

//                 {/* Name */}
//                 <td className="p-3 font-medium">{product.name}</td>

//                 {/* Category */}
//                 <td className="p-3 text-gray-400">{product.category}</td>

//                 {/* Price */}
//                 <td className="p-3">
//                   <span className="line-through text-gray-500 mr-2">
//                     {currency}{product.price}
//                   </span>
//                   <span className="text-green-400 font-semibold">
//                     {currency}{product.offerPrice}
//                   </span>
//                 </td>

//                 {/* Stock Toggle */}
//                 <td className="p-3">
//                   <input
//                     type="checkbox"
//                     checked={product.inStock}
//                     onChange={(e) =>
//                       toggleStock(product._id, e.target.checked)
//                     }
//                   />
//                 </td>

//                 {/* Actions */}
//                 <td className="p-3 flex gap-3">
//                   <button
//                     onClick={() => deleteProduct(product._id)}
//                     className="text-red-500 underline"
//                   >
//                     Delete
//                   </button>
//                 </td>

//               </tr>
//             ))}
//           </tbody>

//         </table>
//       </div>

//     </div>
//   );
// };

// export default ProductList;


import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ProductList = () => {
  const { products = [], axios, fetchProducts, currency } = useAppContext();
  const [search, setSearch] = useState('');

  // 🔥 Toggle Stock
  const toggleStock = async (id, inStock) => {
    try {
      const { data } = await axios.post('/api/product/stock', { id, inStock });

      if (data.success) {
        toast.success('Stock updated');
        fetchProducts();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  // 🔥 Delete Product
  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      const { data } = await axios.delete(`/api/product/${id}`);

      if (data.success) {
        toast.success('Product deleted');
        fetchProducts();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const filteredProducts = products.filter((p) =>
    p?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white px-3 sm:px-6 py-4">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold">
          🍽 Product Management
        </h2>

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-gray-800 border border-gray-700 px-4 py-2 rounded w-full md:w-80 text-sm"
        />
      </div>

      {/* EMPTY STATE */}
      {filteredProducts.length === 0 ? (
        <p className="text-gray-400 text-sm">No products found.</p>
      ) : (
        <>
          {/* ================= DESKTOP TABLE ================= */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm border border-gray-800 rounded-lg overflow-hidden">

              <thead className="bg-gray-800 text-gray-300">
                <tr>
                  <th className="p-3 text-left">Image</th>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Category</th>
                  <th className="p-3 text-left">Price</th>
                  <th className="p-3 text-left">Stock</th>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="border-t border-gray-800 hover:bg-gray-900 transition"
                  >

                    <td className="p-3">
                      <img
                        src={product.image?.[0] || '/placeholder.png'}
                        className="w-12 h-12 rounded object-cover"
                      />
                    </td>

                    <td className="p-3 font-medium">{product.name}</td>

                    <td className="p-3 text-gray-400">{product.category}</td>

                    {/* <td className="p-3">
                      <span className="line-through text-gray-500 mr-2">
                        {currency}{product.price}
                      </span>
                      <span className="text-green-400 font-semibold">
                        {currency}{product.offerPrice}
                      </span>
                    </td> */}
                    <td className="p-3">
  <div className="flex flex-col gap-1">
    {product.variants?.map((v, i) => (
      <span key={i} className="text-xs text-gray-300">
        {v.label}: {currency}{v.offerPrice}
      </span>
    ))}
  </div>
</td>

                    <td className="p-3">
                      <label className="inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={product.inStock}
                          onChange={(e) =>
                            toggleStock(product._id, e.target.checked)
                          }
                          className="w-4 h-4 accent-green-500"
                        />
                        <span className="ml-2 text-xs">
                          {product.inStock ? 'In Stock' : 'Out'}
                        </span>
                      </label>
                    </td>

                    <td className="p-3">
                      <button
                        onClick={() => deleteProduct(product._id)}
                        className="text-red-500 hover:text-red-400 text-sm"
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ================= MOBILE CARDS ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="bg-gray-900 border border-gray-800 rounded-lg p-4 space-y-3"
              >

                <div className="flex gap-3">
                  <img
                    src={product.image?.[0] || '/placeholder.png'}
                    className="w-14 h-14 rounded object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="text-sm font-medium">{product.name}</h3>
                    <p className="text-xs text-gray-400">{product.category}</p>
                  </div>
                </div>

                <div className="text-sm">
                  <span className="line-through text-gray-500 mr-2">
                    {currency}{product.price}
                  </span>
                  <span className="text-green-400 font-semibold">
                    {currency}{product.offerPrice}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={product.inStock}
                      onChange={(e) =>
                        toggleStock(product._id, e.target.checked)
                      }
                      className="accent-green-500"
                    />
                    {product.inStock ? 'In Stock' : 'Out'}
                  </label>

                  <button
                    onClick={() => deleteProduct(product._id)}
                    className="text-red-500 text-xs"
                  >
                    Delete
                  </button>
                </div>

              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ProductList;
// import React, { useState, useEffect } from 'react';
// import { assets, categories } from '../../assets/assets';
// import { useAppContext } from '../../context/AppContext';
// import toast from 'react-hot-toast';

// const retailUnitOptions = [
//   { label: '250g', factor: 0.25 },
//   { label: '500g', factor: 0.5 },
//   { label: '1kg', factor: 1 },
//   { label: '2kg', factor: 2 },
// ];

// const bulkUnitOptions = [
//   { label: '5kg', factor: 5 },
//   { label: '10kg', factor: 10 },
//   { label: '25kg', factor: 25 },
//   { label: '1 Bag(50kg)', factor: 50 },
//   // { label: '1 Pics Unit', factor: 1 },
// ];

// const AddProduct = () => {
//   const [files, setFiles] = useState([]);
//   const [name, setName] = useState('');
//   const [description, setDescription] = useState('');
//   const [category, setCategory] = useState('');
//   const [basePrice, setBasePrice] = useState('');
//   const [discountPercent, setDiscountPercent] = useState('');
//   const [retailUnits, setRetailUnits] = useState([]);
//   const [bulkUnits, setBulkUnits] = useState([]);

//   const { axios } = useAppContext();

//   useEffect(() => {
//     const basePriceNum = parseFloat(basePrice);
//     const discountPercentNum = parseFloat(discountPercent);
//     if (!basePriceNum || discountPercentNum < 0) {
//       setRetailUnits([]);
//       setBulkUnits([]);
//       return;
//     }

//     const calculatePrice = (unit) => {
//       const price = +(basePriceNum * unit.factor).toFixed(2);
//       let discountRate = discountPercentNum;
//       if (unit.factor >= 5) discountRate += 5;
//       if (unit.factor >= 10) discountRate += 5;

//       const discount = +((price * discountRate) / 100).toFixed(2);
//       const sellingPrice = +(price - discount).toFixed(2);

//       return { 
//         label: unit.label, 
//         quantity: { unit: unit.label, value: unit.factor }, 
//         price, 
//         discountPercent: discountRate, 
//         discount, 
//         sellingPrice 
//       };
//     };

//     setRetailUnits(retailUnitOptions.map(calculatePrice));
//     setBulkUnits(bulkUnitOptions.map(calculatePrice));
//   }, [basePrice, discountPercent]);

//   const onSubmitHandler = async (event) => {
//     event.preventDefault();

//     if (!name || !category || !basePrice || !files.length) {
//       toast.error('Please fill all required fields and upload at least one image.');
//       return;
//     }

//     try {
//       const productData = {
//         name,
//         description: description.split('\n'),
//         category,
//         basePrice: parseFloat(basePrice),
//         discountPercent: parseFloat(discountPercent),
//         retailUnits,
//         bulkUnits,
//       };

//       // const formData = new FormData();
//       // formData.append('productData', JSON.stringify(productData));
//       // files.forEach((file) => formData.append('image', file));
//       const formData = new FormData();
//            formData.append('productData', JSON.stringify(productData));
//             for (let i = 0; i < files.length; i++) {
//               formData.append('images', files[i])
//            }

//       const { data } = await axios.post('/api/product/add', formData, {
//         headers: { 'Content-Type': 'multipart/form-data' }
//       });

//       if (data.success) {
//         toast.success(data.message);
//         setName('');
//         setDescription('');
//         setCategory('');
//         setBasePrice('');
//         setDiscountPercent('');
//         setFiles([]);
//         setRetailUnits([]);
//         setBulkUnits([]);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || error.message);
//     }
//   };

//   const handleRetailDiscountChange = (index, value) => {
//     const updated = [...retailUnits];
//     const unit = updated[index];
//     const discountPercentNum = parseFloat(value);
//     if (isNaN(discountPercentNum) || discountPercentNum < 0) return;

//     const discount = +((unit.price * discountPercentNum) / 100).toFixed(2);
//     const sellingPrice = +(unit.price - discount).toFixed(2);

//     updated[index] = { 
//       ...unit, 
//       discountPercent: discountPercentNum, 
//       discount, 
//       sellingPrice 
//     };
//     setRetailUnits(updated);
//   };

//   const handleBulkDiscountChange = (index, value) => {
//     const updated = [...bulkUnits];
//     const unit = updated[index];
//     const discountPercentNum = parseFloat(value);
//     if (isNaN(discountPercentNum) || discountPercentNum < 0) return;

//     const discount = +((unit.price * discountPercentNum) / 100).toFixed(2);
//     const sellingPrice = +(unit.price - discount).toFixed(2);

//     updated[index] = { 
//       ...unit, 
//       discountPercent: discountPercentNum, 
//       discount, 
//       sellingPrice 
//     };
//     setBulkUnits(updated);
//   };

//   return (
//     <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll flex flex-col justify-between">
//       <form onSubmit={onSubmitHandler} className="md:p-10 p-4 space-y-5 max-w-lg">
//         <div>
//           <p className="text-base font-medium">Product Image</p>
//           <div className="flex flex-wrap items-center gap-3 mt-2">
//             {Array(4).fill('').map((_, index) => (
//               <label key={index} htmlFor={`image${index}`}>
//                 <input
//                   onChange={(e) => {
//                     const updatedFiles = [...files];
//                     updatedFiles[index] = e.target.files[0];
//                     setFiles(updatedFiles);
//                   }}
//                   type="file"
//                   id={`image${index}`}
//                   hidden
//                   accept="image/*"
//                 />
//                 <img
//                   className="max-w-24 cursor-pointer"
//                   src={files[index] ? URL.createObjectURL(files[index]) : assets.upload_area}
//                   alt="uploadArea"
//                   width={100}
//                   height={100}
//                 />
//               </label>
//             ))}
//           </div>
//         </div>

//         <div className="flex flex-col gap-1 max-w-md">
//           <label className="text-base font-medium">Product Name</label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Type here"
//             className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
//             required
//           />
//         </div>

//         <div className="flex flex-col gap-1 max-w-md">
//           <label className="text-base font-medium">Base Price (per kg)</label>
//           <input
//             type="number"
//             min="0"
//             value={basePrice}
//             onChange={(e) => setBasePrice(e.target.value)}
//             placeholder="e.g. 100"
//             className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
//             required
//           />
//         </div>

//         <div className="flex flex-col gap-1 max-w-md">
//           <label className="text-base font-medium">Discount (%)</label>
//           <input
//             type="number"
//             min="0"
//             value={discountPercent}
//             onChange={(e) => setDiscountPercent(e.target.value)}
//             placeholder="e.g. 10"
//             className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
//             required
//           />
//         </div>

//         <div className="w-full flex flex-col gap-1">
//           <label className="text-base font-medium">Category</label>
//           <select
//             onChange={(e) => setCategory(e.target.value)}
//             value={category}
//             className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
//             required
//           >
//             <option value="">Select Category</option>
//             {categories.map((item, index) => (
//               <option key={index} value={item.path}>{item.path}</option>
//             ))}
//           </select>
//         </div>

//         {/* Retail Pricing Table */}
//         <div>
//           <p className="text-base font-medium">Retail Unit Pricing</p>
//           <table className="w-full border mt-2">
//             <thead>
//               <tr className="bg-gray-100">
//                 <th className="border px-2 py-1">Unit</th>
//                 <th className="border px-2 py-1">Original Price</th>
//                 <th className="border px-2 py-1">Discount (%)</th>
//                 <th className="border px-2 py-1">Discount ₹</th>
//                 <th className="border px-2 py-1">Selling Price</th>
//               </tr>
//             </thead>
//             <tbody>
//               {retailUnits.map((unit, idx) => (
//                 <tr key={idx}>
//                   <td className="border px-2 py-1">{unit.label}</td>
//                   <td className="border px-2 py-1">₹{unit.price}</td>
//                   <td className="border px-2 py-1">
//                     <input
//                       type="number"
//                       min="0"
//                       value={unit.discountPercent}
//                       onChange={(e) => handleRetailDiscountChange(idx, e.target.value)}
//                       className="w-full px-1 py-0.5"
//                     />
//                   </td>
//                   <td className="border px-2 py-1">₹{unit.discount}</td>
//                   <td className="border px-2 py-1">₹{unit.sellingPrice}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* Bulk Pricing Table */}
//         <div>
//           <p className="text-base font-medium">Bulk Unit Pricing</p>
//           <table className="w-full border mt-2">
//             <thead>
//               <tr className="bg-gray-100">
//                 <th className="border px-2 py-1">Unit</th>
//                 <th className="border px-2 py-1">Original Price</th>
//                 <th className="border px-2 py-1">Discount (%)</th>
//                 <th className="border px-2 py-1">Discount ₹</th>
//                 <th className="border px-2 py-1">Selling Price</th>
//               </tr>
//             </thead>
//             <tbody>
//               {bulkUnits.map((unit, idx) => (
//                 <tr key={idx}>
//                   <td className="border px-2 py-1">{unit.label}</td>
//                   <td className="border px-2 py-1">₹{unit.price}</td>
//                   <td className="border px-2 py-1">
//                     <input
//                       type="number"
//                       min="0"
//                       value={unit.discountPercent}
//                       onChange={(e) => handleBulkDiscountChange(idx, e.target.value)}
//                       className="w-full px-1 py-0.5"
//                     />
//                   </td>
//                   <td className="border px-2 py-1">₹{unit.discount}</td>
//                   <td className="border px-2 py-1">₹{unit.sellingPrice}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         <div className="flex flex-col gap-1 max-w-md">
//           <label className="text-base font-medium">Description</label>
//           <textarea
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             placeholder="Product description"
//             rows={5}
//             className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 rounded cursor-pointer hover:bg-blue-700 transition"
//         >
//           Add Product
//         </button>
//       </form>
//     </div>
//   );
// };

// export default AddProduct;


// // import React, { useState, useEffect } from 'react';
// // import { assets, categories } from '../../assets/assets';
// // import { useAppContext } from '../../context/AppContext';
// // import toast from 'react-hot-toast';

// // const retailUnitOptions = [
// //   { label: '250g', factor: 0.25 },
// //   { label: '500g', factor: 0.5 },
// //   { label: '1kg', factor: 1 },
// //   { label: '2kg', factor: 2 },
// // ];

// // const bulkUnitOptions = [
// //   { label: '5kg', factor: 5 },
// //   { label: '10kg', factor: 10 },
// //   { label: '25kg', factor: 25 },
// //   { label: '1 Bag(50kg)', factor: 50 },
// //   { label: '1 Pics Unit', factor: 1 },
// // ];

// // const AddProduct = () => {
// //   const [files, setFiles] = useState([]);
// //   const [name, setName] = useState('');
// //   const [description, setDescription] = useState('');
// //   const [category, setCategory] = useState('');
// //   const [basePrice, setBasePrice] = useState('');
// //   const [discountPercent, setDiscountPercent] = useState('');
// //   const [retailUnits, setRetailUnits] = useState([]);
// //   const [bulkUnits, setBulkUnits] = useState([]);

// //   const { axios } = useAppContext();

// //   useEffect(() => {
// //     const basePriceNum = parseFloat(basePrice);
// //     const discountPercentNum = parseFloat(discountPercent);
// //     if (!basePriceNum || discountPercentNum < 0) {
// //       setRetailUnits([]);
// //       setBulkUnits([]);
// //       return;
// //     }

// //     const calculatePrice = (unit) => {
// //       const price = +(basePriceNum * unit.factor).toFixed(2);
// //       let discountRate = discountPercentNum;
// //       if (unit.factor >= 5) discountRate += 5;
// //       if (unit.factor >= 10) discountRate += 5;

// //       const discount = +((price * discountRate) / 100).toFixed(2);
// //       const sellingPrice = +(price - discount).toFixed(2);

// //       return {
// //         label: unit.label,
// //         quantity: { unit: unit.label, value: unit.factor },
// //         price,
// //         discountPercent: discountRate,
// //         discount,
// //         sellingPrice,
// //       };
// //     };

// //     setRetailUnits(retailUnitOptions.map(calculatePrice));
// //     setBulkUnits(bulkUnitOptions.map(calculatePrice));
// //   }, [basePrice, discountPercent]);

// //   const onSubmitHandler = async (event) => {
// //     event.preventDefault();

// //     if (!name || !category || !basePrice || !files.length) {
// //       toast.error('Please fill all required fields and upload at least one image.');
// //       return;
// //     }

// //     try {
// //       const productData = {
// //         name,
// //         description: description.split('\n'),
// //         category,
// //         basePrice: parseFloat(basePrice),
// //         discountPercent: parseFloat(discountPercent),
// //         retailUnits,
// //         bulkUnits,
// //       };

// //       const formData = new FormData();
// //       formData.append('productData', JSON.stringify(productData));
// //       files.forEach((file) => formData.append('images', file));

// //       const { data } = await axios.post('/api/product/add', formData, {
// //         headers: { 'Content-Type': 'multipart/form-data' },
// //       });

// //       if (data.success) {
// //         toast.success(data.message);
// //         setName('');
// //         setDescription('');
// //         setCategory('');
// //         setBasePrice('');
// //         setDiscountPercent('');
// //         setFiles([]);
// //         setRetailUnits([]);
// //         setBulkUnits([]);
// //       } else {
// //         toast.error(data.message);
// //       }
// //     } catch (error) {
// //       toast.error(error.response?.data?.message || error.message);
// //     }
// //   };

// //   const handleRetailDiscountChange = (index, value) => {
// //     const updated = [...retailUnits];
// //     const unit = updated[index];
// //     const discountPercentNum = parseFloat(value);
// //     if (isNaN(discountPercentNum) || discountPercentNum < 0) return;

// //     const discount = +((unit.price * discountPercentNum) / 100).toFixed(2);
// //     const sellingPrice = +(unit.price - discount).toFixed(2);

// //     updated[index] = {
// //       ...unit,
// //       discountPercent: discountPercentNum,
// //       discount,
// //       sellingPrice,
// //     };
// //     setRetailUnits(updated);
// //   };

// //   const handleBulkDiscountChange = (index, value) => {
// //     const updated = [...bulkUnits];
// //     const unit = updated[index];
// //     const discountPercentNum = parseFloat(value);
// //     if (isNaN(discountPercentNum) || discountPercentNum < 0) return;

// //     const discount = +((unit.price * discountPercentNum) / 100).toFixed(2);
// //     const sellingPrice = +(unit.price - discount).toFixed(2);

// //     updated[index] = {
// //       ...unit,
// //       discountPercent: discountPercentNum,
// //       discount,
// //       sellingPrice,
// //     };
// //     setBulkUnits(updated);
// //   };

// //   return (
// //     <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll flex flex-col justify-between">
// //       <form onSubmit={onSubmitHandler} className="md:p-10 p-4 space-y-5 max-w-lg">
// //         <div>
// //           <p className="text-base font-medium">Product Image</p>
// //           <div className="flex flex-wrap items-center gap-3 mt-2">
// //             {Array(4).fill('').map((_, index) => (
// //               <label key={index} htmlFor={`image${index}`}>
// //                 <input
// //                   onChange={(e) => {
// //                     const updatedFiles = [...files];
// //                     updatedFiles[index] = e.target.files[0];
// //                     setFiles(updatedFiles);
// //                   }}
// //                   type="file"
// //                   id={`image${index}`}
// //                   hidden
// //                   accept="image/*"
// //                 />
// //                 <img
// //                   className="max-w-24 cursor-pointer"
// //                   src={files[index] ? URL.createObjectURL(files[index]) : assets.upload_area}
// //                   alt="uploadArea"
// //                   width={100}
// //                   height={100}
// //                 />
// //               </label>
// //             ))}
// //           </div>
// //         </div>

// //         <div className="flex flex-col gap-1 max-w-md">
// //           <label className="text-base font-medium">Product Name</label>
// //           <input
// //             type="text"
// //             value={name}
// //             onChange={(e) => setName(e.target.value)}
// //             placeholder="Type here"
// //             className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
// //             required
// //           />
// //         </div>

// //         <div className="flex flex-col gap-1 max-w-md">
// //           <label className="text-base font-medium">Base Price (per kg)</label>
// //           <input
// //             type="number"
// //             min="0"
// //             value={basePrice}
// //             onChange={(e) => setBasePrice(e.target.value)}
// //             placeholder="e.g. 100"
// //             className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
// //             required
// //           />
// //         </div>

// //         <div className="flex flex-col gap-1 max-w-md">
// //           <label className="text-base font-medium">Discount (%)</label>
// //           <input
// //             type="number"
// //             min="0"
// //             value={discountPercent}
// //             onChange={(e) => setDiscountPercent(e.target.value)}
// //             placeholder="e.g. 10"
// //             className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
// //             required
// //           />
// //         </div>

// //         <div className="w-full flex flex-col gap-1">
// //           <label className="text-base font-medium">Category</label>
// //           <select
// //             onChange={(e) => setCategory(e.target.value)}
// //             value={category}
// //             className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
// //             required
// //           >
// //             <option value="">Select Category</option>
// //             {categories.map((item, index) => (
// //               <option key={index} value={item.path}>{item.path}</option>
// //             ))}
// //           </select>
// //         </div>

// //         <div className="flex flex-col gap-1 max-w-md">
// //           <label className="text-base font-medium">Description</label>
// //           <textarea
// //             value={description}
// //             onChange={(e) => setDescription(e.target.value)}
// //             placeholder="Product description"
// //             rows={5}
// //             className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
// //           />
// //         </div>

// //         {/* Retail Pricing Table */}
// //         <div>
// //           <p className="text-base font-medium">Retail Unit Pricing</p>
// //           <table className="w-full border mt-2">
// //             <thead>
// //               <tr className="bg-gray-100">
// //                 <th className="border px-2 py-1">Unit</th>
// //                 <th className="border px-2 py-1">Original Price</th>
// //                 <th className="border px-2 py-1">Discount (%)</th>
// //                 <th className="border px-2 py-1">Discount ₹</th>
// //                 <th className="border px-2 py-1">Selling Price</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {retailUnits.map((unit, idx) => (
// //                 <tr key={idx}>
// //                   <td className="border px-2 py-1">{unit.label}</td>
// //                   <td className="border px-2 py-1">₹{unit.price}</td>
// //                   <td className="border px-2 py-1">
// //                     <input
// //                       type="number"
// //                       min="0"
// //                       value={unit.discountPercent}
// //                       onChange={(e) => handleRetailDiscountChange(idx, e.target.value)}
// //                       className="w-full px-1 py-0.5"
// //                     />
// //                   </td>
// //                   <td className="border px-2 py-1">₹{unit.discount}</td>
// //                   <td className="border px-2 py-1">₹{unit.sellingPrice}</td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>

// //         {/* Bulk Pricing Table */}
// //         <div>
// //           <p className="text-base font-medium">Bulk Unit Pricing</p>
// //           <table className="w-full border mt-2">
// //             <thead>
// //               <tr className="bg-gray-100">
// //                 <th className="border px-2 py-1">Unit</th>
// //                 <th className="border px-2 py-1">Original Price</th>
// //                 <th className="border px-2 py-1">Discount (%)</th>
// //                 <th className="border px-2 py-1">Discount ₹</th>
// //                 <th className="border px-2 py-1">Selling Price</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {bulkUnits.map((unit, idx) => (
// //                 <tr key={idx}>
// //                   <td className="border px-2 py-1">{unit.label}</td>
// //                   <td className="border px-2 py-1">₹{unit.price}</td>
// //                   <td className="border px-2 py-1">
// //                     <input
// //                       type="number"
// //                       min="0"
// //                       value={unit.discountPercent}
// //                       onChange={(e) => handleBulkDiscountChange(idx, e.target.value)}
// //                       className="w-full px-1 py-0.5"
// //                     />
// //                   </td>
// //                   <td className="border px-2 py-1">₹{unit.discount}</td>
// //                   <td className="border px-2 py-1">₹{unit.sellingPrice}</td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>

// //         <button
// //           type="submit"
// //           className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
// //         >
// //           Add Product
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default AddProduct;

// import React, { useState } from 'react';
// import { assets, categories } from '../../assets/assets';
// import { useAppContext } from '../../context/AppContext';
// import toast from 'react-hot-toast';

// const AddProduct = () => {
//   const [files, setFiles] = useState([]);
//   const [name, setName] = useState('');
//   const [description, setDescription] = useState('');
//   const [category, setCategory] = useState('');
//   const [price, setPrice] = useState('');
//   const [offerPrice, setOfferPrice] = useState('');

//   const { axios } = useAppContext();

//   const onSubmitHandler = async (e) => {
//     e.preventDefault();

//     if (!name || !category || !price || !files.length) {
//       return toast.error('Fill all required fields');
//     }

//     if (offerPrice && offerPrice > price) {
//       return toast.error("Offer price can't be greater than price");
//     }

//     try {
//       const productData = {
//         name,
//         description: description.split('\n'),
//         category,
//         price: parseFloat(price),
//         offerPrice: parseFloat(offerPrice || price),
//       };

//       const formData = new FormData();
//       formData.append('productData', JSON.stringify(productData));

//       files.forEach(file => file && formData.append('images', file));

//       const { data } = await axios.post('/api/product/add', formData);

//       if (data.success) {
//         toast.success('Product Added');
//         setName('');
//         setDescription('');
//         setCategory('');
//         setPrice('');
//         setOfferPrice('');
//         setFiles([]);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 text-gray-200 p-6">

//       <form onSubmit={onSubmitHandler} className="max-w-xl mx-auto space-y-6">

//         <h2 className="text-2xl font-semibold">🍽 Add Menu Item</h2>

//         {/* Images */}
//         <div>
//           <p className="mb-2">Upload Images</p>
//           <div className="flex gap-3">
//             {[0,1,2,3].map((i) => (
//               <label key={i}>
//                 <input
//                   type="file"
//                   hidden
//                   onChange={(e) => {
//                     const updated = [...files];
//                     updated[i] = e.target.files[0];
//                     setFiles(updated);
//                   }}
//                 />
//                 <img
//                   src={files[i] ? URL.createObjectURL(files[i]) : assets.upload_area}
//                   className="w-20 h-20 object-cover rounded-lg border border-gray-700 cursor-pointer"
//                 />
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Name */}
//         <input
//           placeholder="Dish Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded"
//         />

//         {/* Category */}
//         <select
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded"
//         >
//           <option value="">Select Category</option>
//           {categories.map((c, i) => (
//             <option key={i} value={c.path}>{c.path}</option>
//           ))}
//         </select>

//         {/* Price */}
//         <input
//           type="number"
//           placeholder="Price (₹)"
//           value={price}
//           onChange={(e) => setPrice(e.target.value)}
//           className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded"
//         />

//         {/* Offer Price */}
//         <input
//           type="number"
//           placeholder="Offer Price (optional)"
//           value={offerPrice}
//           onChange={(e) => setOfferPrice(e.target.value)}
//           className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded"
//         />

//         {/* Description */}
//         <textarea
//           placeholder="Description"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded"
//         />

//         {/* Button */}
//         <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded text-white font-medium">
//           Add Product
//         </button>

//       </form>
//     </div>
//   );
// };

// export default AddProduct;

// import React, { useState } from 'react';
// import { assets, categories } from '../../assets/assets';
// import { useAppContext } from '../../context/AppContext';
// import toast from 'react-hot-toast';

// const AddProduct = () => {
//   const [files, setFiles] = useState([]);
//   const [name, setName] = useState('');
//   const [description, setDescription] = useState('');
//   const [category, setCategory] = useState('');
//   const [price, setPrice] = useState('');
//   const [offerPrice, setOfferPrice] = useState('');
//   const [isVeg, setIsVeg] = useState(false);
//   const [isBestSeller, setIsBestSeller] = useState(false);

//   const { axios } = useAppContext();

//   const onSubmitHandler = async (e) => {
//     e.preventDefault();

//     if (!name || !category || !price || !files.length) {
//       return toast.error('Fill all required fields');
//     }

//     if (offerPrice && Number(offerPrice) > Number(price)) {
//       return toast.error("Offer price can't be greater than price");
//     }

//     try {
//       const productData = {
//         name,
//         description: description.split('\n'),
//         category,
//         price: Number(price),
//         offerPrice: Number(offerPrice || price),
//         isVeg,
//         isBestSeller,
//       };

//       const formData = new FormData();
//       formData.append('productData', JSON.stringify(productData));

//       files.forEach(file => {
//         if (file) formData.append('images', file);
//       });

//       const { data } = await axios.post('/api/product/add', formData);

//       if (data.success) {
//         toast.success('Product Added Successfully 🎉');

//         // reset
//         setName('');
//         setDescription('');
//         setCategory('');
//         setPrice('');
//         setOfferPrice('');
//         setFiles([]);
//         setIsVeg(false);
//         setIsBestSeller(false);

//       } else {
//         toast.error(data.message);
//       }

//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-gray-200 p-6">

//       <form onSubmit={onSubmitHandler} className="max-w-2xl mx-auto space-y-6 bg-gray-900/60 backdrop-blur-md p-6 rounded-xl border border-gray-800">

//         <h2 className="text-2xl font-semibold">🍽 Add Menu Item</h2>

//         {/* Images */}
//         <div>
//           <p className="mb-2 text-sm text-gray-400">Upload Images</p>
//           <div className="flex gap-3 flex-wrap">
//             {[0,1,2,3].map((i) => (
//               <label key={i}>
//                 <input
//                   type="file"
//                   hidden
//                   onChange={(e) => {
//                     const updated = [...files];
//                     updated[i] = e.target.files[0];
//                     setFiles(updated);
//                   }}
//                 />
//                 <img
//                   src={files[i] ? URL.createObjectURL(files[i]) : assets.upload_area}
//                   className="w-20 h-20 object-cover rounded-lg border border-gray-700 cursor-pointer hover:opacity-80"
//                 />
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Name */}
//         <div>
//           <p className="text-sm mb-1 text-gray-400">Dish Name</p>
//           <input
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg outline-none focus:border-gray-500"
//           />
//         </div>

//         {/* Category */}
//         <div>
//           <p className="text-sm mb-1 text-gray-400">Category</p>
//           <select
//             value={category}
//             onChange={(e) => setCategory(e.target.value)}
//             className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg"
//           >
//             <option value="">Select Category</option>
//             {categories.map((c, i) => (
//               <option key={i} value={c.path}>{c.path}</option>
//             ))}
//           </select>
//         </div>

//         {/* Price Row */}
//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <p className="text-sm mb-1 text-gray-400">Price (₹)</p>
//             <input
//               type="number"
//               value={price}
//               onChange={(e) => setPrice(e.target.value)}
//               className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg"
//             />
//           </div>

//           <div>
//             <p className="text-sm mb-1 text-gray-400">Offer Price</p>
//             <input
//               type="number"
//               value={offerPrice}
//               onChange={(e) => setOfferPrice(e.target.value)}
//               className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg"
//             />
//           </div>
//         </div>

//         {/* Toggles */}
//         <div className="flex gap-6">
//           <label className="flex items-center gap-2 cursor-pointer">
//             <input
//               type="checkbox"
//               checked={isVeg}
//               onChange={() => setIsVeg(!isVeg)}
//             />
//             Veg 🌱
//           </label>

//           <label className="flex items-center gap-2 cursor-pointer">
//             <input
//               type="checkbox"
//               checked={isBestSeller}
//               onChange={() => setIsBestSeller(!isBestSeller)}
//             />
//             Bestseller 🔥
//           </label>
//         </div>

//         {/* Description */}
//         <div>
//           <p className="text-sm mb-1 text-gray-400">Description</p>
//           <textarea
//             rows={4}
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             placeholder="Write each line as bullet..."
//             className="w-full bg-gray-800 border border-gray-700 px-4 py-2 rounded-lg"
//           />
//         </div>

//         {/* Button */}
//         <button className="w-full bg-white text-black hover:bg-gray-200 py-3 rounded-lg font-medium transition">
//           Add Product
//         </button>

//       </form>
//     </div>
//   );
// };

// export default AddProduct;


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

  const [isVeg, setIsVeg] = useState(false);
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
      const productData = {
        name,
        description: description.split('\n'),
        category,
        variants: variants.map(v => ({
          label: v.label,
          price: Number(v.price),
          offerPrice: Number(v.offerPrice || v.price),
        })),
        isVeg,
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
        setIsVeg(false);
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
            {[0,1,2,3].map((i) => (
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
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isVeg}
              onChange={() => setIsVeg(!isVeg)}
            />
            Veg 🌱
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isBestSeller}
              onChange={() => setIsBestSeller(!isBestSeller)}
            />
            Bestseller 🔥
          </label>
        </div>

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
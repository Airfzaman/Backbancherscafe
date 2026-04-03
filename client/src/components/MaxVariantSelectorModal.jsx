// import React from "react";
// import ReactDOM from "react-dom";
// import { assets } from "../assets/assets";
// import { useAppContext } from "../context/AppContext";

// const VariantSelectorModal = ({ product, onClose, onAdd }) => {
//   const { currency, cartItems } = useAppContext();

//   const modalContent = (
//     <div
//       onClick={onClose}
//       className="fixed top-0 left-0 w-full h-full z-50 bg-black/50 flex items-center justify-center"
//     >
//       <div
//         onClick={(e) => e.stopPropagation()}
//         className="bg-white rounded-xl w-full max-w-md p-4 sm:p-6 space-y-4 mx-4"
//       >
//         {/* Header */}
//         <div className="flex justify-between items-center border-b pb-2">
//           <p className="text-lg font-semibold text-gray-800">Choose a Variant</p>
//           {/* <button onClick={onClose}>
//             <img src={assets.cross_icon} alt="Close" className="w-5 h-5" />
//           </button> */}
//           <button onClick={onClose} className="p-1 rounded hover:bg-gray-100">
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     className="w-5 h-5 text-gray-600"
//     fill="none"
//     viewBox="0 0 24 24"
//     stroke="currentColor"
//     strokeWidth={2}
//   >
//     <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
//   </svg>
// </button>

//         </div>

//         {/* Product Info */}
//         <div className="flex gap-4">
//           {/* <img
//             src={product.image[0]}
//             alt={product.name}
//             className="w-20 h-20 object-contain"
//           /> */}
//           <div>
//             <p className="text-base font-medium text-gray-800">{product.name}</p>
//             <p className="text-xs text-gray-500 capitalize">{product.category}</p>
//           </div>
//         </div>

//         {/* Variant Cards */}
//         <div className="space-y-3">
//           {product.bulkUnits.map((unit, idx) => {
//             const isInCart = cartItems[product._id]?.unit?.label === unit.label;

//             return (
//               <div
//                 key={idx}
//                 className="bg-white border border-gray-300 rounded-lg flex items-center gap-4 p-2"
//               >
//                 {/* Image + Discount */}
//                 <div className="relative">
//                   <img
//                     src={product.image[0]}
//                     alt="variant"
//                     className="w-14 h-14 object-cover rounded"
//                   />
//                   {unit.discountPercent > 0 && (
//                     <div className="absolute top-0 left-0 bg-red-600 text-white text-[8px] px-1.5 py-0.5 font-bold rounded-bl">
//                       {unit.discountPercent}% OFF
//                     </div>
//                   )}
//                 </div>
// {/* <div className="relative">
//   <img
//     src={product.image[0]}
//     alt="variant"
//     className="w-14 h-14 object-cover rounded"
//   />
//   {unit.discountPercent > 0 && (
//     <div className="absolute top-0 left-0 z-10 px-1.5 py-0.5 bg-blue-600 text-white text-[9px] sm:text-[10px] font-semibold leading-tight rounded-br-md max-w-[80%] truncate">
//       {unit.discountPercent}% OFF
//     </div>
//   )}
// </div> */}

//                 {/* Details */}
//                 <div className="flex-1">
//                   <p className="text-sm text-gray-700 font-medium">{unit.label}</p>
//                   <div className="flex items-center gap-2 text-sm mt-1">
//                     <span className="text-black font-semibold">
//                       {currency}{unit.sellingPrice}
//                     </span>
//                     {unit.price > unit.sellingPrice && (
//                       <span className="line-through text-xs text-gray-400">
//                         {currency}{unit.price}
//                       </span>
//                     )}
//                   </div>
//                 </div>

//                 {/* Button */}
//                 {!isInCart ? (
//                   <button
//                     onClick={() => onAdd(product._id, unit)}
//                     className="text-green-600 border border-green-600 px-4 py-1 rounded text-sm font-semibold"
//                   >
//                     ADD
//                   </button>
//                 ) : (
//                   <div className="text-green-600 text-sm font-medium">In Cart</div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );

//   return ReactDOM.createPortal(modalContent, document.getElementById("modal-root"));
// };

// export default VariantSelectorModal;

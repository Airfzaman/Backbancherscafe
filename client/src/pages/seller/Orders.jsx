// import React, { useEffect, useState } from 'react'
// import { useAppContext } from '../../context/AppContext'
// import { assets, dummyOrders } from '../../assets/assets'
// import toast from 'react-hot-toast'

// const Orders = () => {
//     const {currency, axios} = useAppContext()
//     const [orders, setOrders] = useState([])

//     const fetchOrders = async () =>{
//         try {
//             const { data } = await axios.get('/api/order/seller');
//             if(data.success){
//                 setOrders(data.orders)
//             }else{
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     };


//     useEffect(()=>{
//         fetchOrders();
//     },[])


//   return (
//     <div className='no-scrollbar flex-1 h-[95vh] overflow-y-scroll'>
//     <div className="md:p-10 p-4 space-y-4">
//             <h2 className="text-lg font-medium">Orders List</h2>
//             {orders.map((order, index) => (
//                 <div key={index} className="flex flex-col md:items-center md:flex-row gap-5 justify-between p-5 max-w-4xl rounded-md border border-gray-300">

//                     <div className="flex gap-5 max-w-80">
//                         <img className="w-12 h-12 object-cover" src={assets.box_icon} alt="boxIcon" />
//                         <div>
//                             {order.items.map((item, index) => (
//                                 <div key={index} className="flex flex-col">
//                                     <p className="font-medium">
//                                         {item.product.name}{" "} 
//                                         <span className="text-primary">x {item.quantity}</span>
//                                     </p>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                     <div className="text-sm md:text-base text-black/60">
//                         <p className='text-black/80'>
//                         {order.address.firstName} {order.address.lastName}</p>

//                         <p>{order.address.street}, {order.address.city}</p>
//                         <p> {order.address.state}, {order.address.zipcode}, {order.address.country}</p>
//                         <p></p>
//                         <p>{order.address.phone}</p>
//                     </div>

//                     <p className="font-medium text-lg my-auto">
//                     {currency}{order.amount}</p>

//                     <div className="flex flex-col text-sm md:text-base text-black/60">
//                         <p>Method: {order.paymentType}</p>
//                         <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
//                         <p>Payment: {order.isPaid ? "Paid" : "Pending"}</p>
//                     </div>
//                 </div>
//             ))}
//         </div>
//         </div>
//   )
// }

// export default Orders


// import React, { useEffect, useState } from 'react'
// import { useAppContext } from '../../context/AppContext'
// import { assets } from '../../assets/assets'
// import toast from 'react-hot-toast'
// import { Check, Loader2 } from 'lucide-react'

// const Orders = () => {
//     const { currency, axios } = useAppContext()
//     const [orders, setOrders] = useState([])
//     const [loading, setLoading] = useState(false)
//     const [updatingOrderId, setUpdatingOrderId] = useState(null)

//     const fetchOrders = async () => {
//         try {
//             setLoading(true)
//             const { data } = await axios.get('/api/order/seller')
//             if (data.success) {
//                 setOrders(data.orders)
//             } else {
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         } finally {
//             setLoading(false)
//         }
//     }

//     const handleStatusChange = async (orderId, newStatus) => {
//         const confirm = window.confirm(`Are you sure you want to change status to ${newStatus}?`)
//         if (!confirm) return

//         try {
//             setUpdatingOrderId(orderId)
//             const { data } = await axios.put(`/api/order/status/${orderId}`, { status: newStatus })
//             if (data.success) {
//                 toast.success("Status updated")
//                 fetchOrders()
//             } else {
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         } finally {
//             setUpdatingOrderId(null)
//         }
//     }

//     useEffect(() => {
//         fetchOrders()
//     }, [])

//     return (
//         <div className='no-scrollbar flex-1 h-[95vh] overflow-y-scroll'>
//             <div className="md:p-10 p-4 space-y-4">
//                 <h2 className="text-lg font-medium">Orders List</h2>
//                 {loading ? <p>Loading...</p> : orders.map((order, index) => (
//                     <div key={index} className="flex flex-col md:items-center md:flex-row gap-5 justify-between p-5 max-w-4xl rounded-md border border-gray-300">

//                         <div className="flex gap-5 max-w-80">
//                             <img className="w-12 h-12 object-cover" src={assets.box_icon} alt="boxIcon" />
//                             <div>
//                                 {order.items.map((item, index) => (
//                                     <div key={index} className="flex flex-col">
//                                         <p className="font-medium">
//                                             {item.product.name}{" "}
//                                             <span className="text-primary">x {item.quantity}</span>
//                                         </p>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>

//                         <div className="text-sm md:text-base text-black/60">
//                             <p className='text-black/80'>
//                                 {order.address.firstName} {order.address.lastName}</p>

//                             <p>{order.address.street}, {order.address.city}</p>
//                             <p> {order.address.state}, {order.address.zipcode}, {order.address.country}</p>
//                             <p>{order.address.phone}</p>
//                         </div>

//                         <p className="font-medium text-lg my-auto">
//                             {currency}{order.amount}</p>

//                         <div className="flex flex-col text-sm md:text-base text-black/60">
//                             <p>Method: {order.paymentType}</p>
//                             <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
//                             <p>Payment: {order.isPaid ? "Paid" : "Pending"}</p>

//                             <div className="mt-2">
//                                 <label className="block text-sm mb-1">Status:</label>
//                                 <select
//                                     className="border border-gray-300 rounded px-2 py-1 text-sm w-full"
//                                     value={order.status}
//                                     onChange={(e) => handleStatusChange(order._id, e.target.value)}
//                                     disabled={updatingOrderId === order._id}
//                                 >
//                                     <option>Ordered</option>
//                                     <option>Processing</option>
//                                     <option>Shipped</option>
//                                     <option>Out for Delivery</option>
//                                     <option>Delivered</option>
//                                 </select>
//                                 {updatingOrderId === order._id && <Loader2 className="w-4 h-4 animate-spin text-primary mt-1" />}
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     )
// }

// export default Orders


// import React, { useEffect, useState } from 'react';
// import { useAppContext } from '../../context/AppContext';
// import { assets } from '../../assets/assets';
// import toast from 'react-hot-toast';
// import { Check, Loader2, PhoneCall, CalendarDays, ShoppingCart } from 'lucide-react';

// const statusColor = {
//   Ordered: 'bg-gray-100 text-gray-600',
//   Processing: 'bg-blue-100 text-blue-600',
//   Shipped: 'bg-yellow-100 text-yellow-700',
//   'Out for Delivery': 'bg-orange-100 text-orange-600',
//   Delivered: 'bg-green-100 text-green-700',
// };

// const Orders = () => {
//   const { currency, axios } = useAppContext();
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [updatingOrderId, setUpdatingOrderId] = useState(null);

//   const fetchOrders = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get('/api/order/seller');
//       console.log("Fetched Orders:", data);
//       if (data.success) {
//         setOrders(data.orders);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (orderId, newStatus) => {
//     const confirm = window.confirm(`Are you sure you want to change status to ${newStatus}?`);
//     if (!confirm) return;

//     try {
//       setUpdatingOrderId(orderId);
//       const { data } = await axios.put(`/api/order/status/${orderId}`, { status: newStatus });
//       if (data.success) {
//         toast.success('Status updated');
//         fetchOrders();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     } finally {
//       setUpdatingOrderId(null);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);
//   return (
//     <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll bg-white">
//       <div className="md:p-10 p-4 space-y-6 max-w-6xl mx-auto">
//         <h2 className="text-xl font-semibold text-gray-800">Orders List</h2>

//         {loading ? (
//           <p>Loading...</p>
//         ) : (
//           orders
//             .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
//             .map((order, index) => (
//               <div
//                 key={index}
//                 className="border border-gray-300 rounded-md p-5 space-y-4 shadow-sm"
//               >
//                 <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
//                   <div className="text-xs text-gray-500">Order ID: {order._id.slice(-6).toUpperCase()}</div>
//                   <span
//                     className={`text-xs font-medium px-2 py-1 rounded-full mt-2 sm:mt-0 ${statusColor[order.status]}`}
//                   >
//                     {order.status}
//                   </span>
//                 </div>

//                 <div className="flex flex-col lg:flex-row justify-between gap-4">
//                   {/* Items */}
//                   <div className="flex flex-col gap-2 flex-1">
//                     <div className="flex items-center gap-2 text-gray-700">
//                       <ShoppingCart className="w-4 h-4" />
//                       <span className="font-medium">Items:</span>
//                     </div>
//                     {order.items.map((item, idx) => (
//                       <div key={idx} className="ml-6 text-sm text-gray-800">
//                         {item.product.name} - <span className="text-gray-500">{item.unit.label}</span> x {item.quantity}
//                       </div>
//                     ))}
//                   </div>

//                   {/* Customer Address */}
//                   <div className="text-sm text-gray-700 flex-1">
//                     <p className="font-medium text-gray-800">Customer</p>
//                     <p>{order.address.firstName} {order.address.lastName}</p>
//                     <p>{order.address.street}, {order.address.city}</p>
//                     <p>{order.address.state} - {order.address.zipcode}</p>
//                     <p className="flex items-center gap-1"><PhoneCall className="w-4 h-4" />{order.address.phone}</p>
//                   </div>

//                   {/* Meta */}
//                   <div className="text-sm flex-1 text-gray-700">
//                     <p><strong>Total:</strong> {currency}{order.amount}</p>
//                     <p><strong>Method:</strong> {order.paymentType}</p>
//                     <p className="flex items-center gap-1">
//                       <CalendarDays className="w-4 h-4" />
//                       {new Date(order.createdAt).toLocaleString()}
//                     </p>
//                     <p><strong>Payment:</strong> {order.isPaid ? 'Paid' : 'Pending'}</p>
//                     <div className="mt-2">
//                       <label className="text-sm font-medium">Update Status:</label>
//                       <div className="flex items-center gap-2 mt-1">
//                         <select
//                           className="border border-gray-300 rounded px-2 py-1 text-sm"
//                           value={order.status}
//                           onChange={(e) => handleStatusChange(order._id, e.target.value)}
//                           disabled={updatingOrderId === order._id || order.status === 'Delivered'}
//                         >
//                           <option>Ordered</option>
//                           <option>Processing</option>
//                           <option>Shipped</option>
//                           <option>Out for Delivery</option>
//                           <option>Delivered</option>
//                         </select>
//                         {updatingOrderId === order._id && <Loader2 className="w-4 h-4 animate-spin text-primary" />}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default Orders;


// import React, { useEffect, useState } from 'react';
// import { useAppContext } from '../../context/AppContext';
// import { assets } from '../../assets/assets';
// import toast from 'react-hot-toast';
// import { Loader2, PackageSearch } from 'lucide-react';

// const Orders = () => {
//   const { currency, axios } = useAppContext();
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [updatingOrderId, setUpdatingOrderId] = useState(null);

//   const fetchOrders = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get('/api/order/seller');
//       if (data.success) {
//         setOrders(data.orders);
//       } else {
//         toast.error(data.message || 'Failed to fetch orders');
//       }
//     } catch (error) {
//       toast.error(error.message || 'Server error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (orderId, newStatus) => {
//     const confirmChange = window.confirm(`Change status to "${newStatus}"?`);
//     if (!confirmChange) return;

//     try {
//       setUpdatingOrderId(orderId);
//       const { data } = await axios.put(`/api/order/status/${orderId}`, { status: newStatus });
//       if (data.success) {
//         toast.success('Status updated');
//         fetchOrders();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message || 'Error updating status');
//     } finally {
//       setUpdatingOrderId(null);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-[90vh] text-gray-500">
//         <Loader2 className="w-6 h-6 mr-2 animate-spin" />
//         Loading Orders...
//       </div>
//     );
//   }

//   if (!orders.length) {
//     return (
//       <div className="flex flex-col items-center justify-center h-[90vh] text-gray-400">
//         <PackageSearch className="w-12 h-12 mb-2" />
//         <p>No orders found</p>
//       </div>
//     );
//   }

//   return (
//     <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll">
//       <div className="md:p-10 p-4 space-y-6">
//         <h2 className="text-xl font-semibold text-gray-800">Orders List</h2>

//         {orders.map((order) => (
//           <div
//             key={order._id}
//             className="border border-gray-300 rounded-md p-4 flex flex-col gap-4 shadow-sm bg-white"
//           >
//             {/* 🧾 Order Items */}
//             <div className="flex flex-col gap-3">
//               {order.items.map((item, index) => (
//                 <div key={index} className="flex items-center gap-4">
//                   <img
//                     src={item.product?.image?.[0] || assets.box_icon}
//                     alt="product"
//                     className="w-12 h-12 object-cover rounded border"
//                   />
//                   <div>
//                     <p className="font-medium text-sm">
//                       {item.product?.name}{' '}
//                       <span className="text-gray-500 font-normal">({item.unit?.label})</span>
//                     </p>
//                     <p className="text-sm text-gray-600">
//                       Qty: <span className="font-medium">{item.quantity}</span> | Price: {currency}
//                       {item.unit?.sellingPrice}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* 📍 Address + Meta */}
//             <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-700">
//               <div>
//                 <p className="font-semibold">Shipping Address</p>
//                 <p>
//                   {order.address?.firstName} {order.address?.lastName}
//                 </p>
//                 <p>
//                   {order.address?.street}, {order.address?.city}
//                 </p>
//                 <p>
//                   {order.address?.state} - {order.address?.zipcode}
//                 </p>
//                 <p>{order.address?.phone}</p>
//               </div>

//               <div>
//                 <p>
//                   <span className="font-semibold">Order Date:</span>{' '}
//                   {new Date(order.createdAt).toLocaleDateString()}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Payment:</span>{' '}
//                   {order.isPaid ? 'Paid' : 'Pending'}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Payment Method:</span> {order.paymentType}
//                 </p>
//                 <p>
//                   <span className="font-semibold">Shipping Fee:</span> {currency}
//                   {order.shippingFee}
//                 </p>
//               </div>

//               <div className="flex flex-col justify-between">
//                 <p className="font-semibold text-lg text-black">
//                   Total: {currency}
//                   {order.amount}
//                 </p>

//                 {/* 🛠️ Status Control */}
//                 <div>
//                   <label className="block text-sm font-medium mb-1">Order Status:</label>
//                   <select
//                     className="border border-gray-300 rounded px-3 py-1 text-sm w-full"
//                     value={order.status}
//                     onChange={(e) => handleStatusChange(order._id, e.target.value)}
//                     disabled={updatingOrderId === order._id}
//                   >
//                     <option>Order Placed</option>
//                     <option>Processing</option>
//                     <option>Shipped</option>
//                     <option>Out for Delivery</option>
//                     <option>Delivered</option>
//                   </select>
//                   {updatingOrderId === order._id && (
//                     <Loader2 className="w-4 h-4 animate-spin text-primary mt-1" />
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Orders;


// import React, { useEffect, useState } from 'react';
// import { useAppContext } from '../../context/AppContext';
// import { assets } from '../../assets/assets';
// import toast from 'react-hot-toast';
// import { Loader2, PackageSearch, Search } from 'lucide-react';

// const Orders = () => {
//   const { currency, axios } = useAppContext();
//   const [orders, setOrders] = useState([]);
//   const [filteredOrders, setFilteredOrders] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [updatingOrderId, setUpdatingOrderId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [statusFilter, setStatusFilter] = useState('All');
//   const [sortOrder, setSortOrder] = useState('desc');

//   const fetchOrders = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get('/api/order/seller');
//       if (data.success) {
//         setOrders(data.orders);
//       } else {
//         toast.error(data.message || 'Failed to fetch orders');
//       }
//     } catch (error) {
//       toast.error(error.message || 'Server error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (orderId, newStatus) => {
//     const confirmChange = window.confirm(`Change status to "${newStatus}"?`);
//     if (!confirmChange) return;

//     try {
//       setUpdatingOrderId(orderId);
//       const { data } = await axios.put(`/api/order/status/${orderId}`, { status: newStatus });
//       if (data.success) {
//         toast.success('Status updated');
//         fetchOrders();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message || 'Error updating status');
//     } finally {
//       setUpdatingOrderId(null);
//     }
//   };

//   // Filter + Sort
//   useEffect(() => {
//     let result = [...orders];

//     if (searchQuery) {
//       result = result.filter((order) =>
//         `${order.address?.firstName} ${order.address?.lastName}`
//           .toLowerCase()
//           .includes(searchQuery.toLowerCase())
//       );
//     }

//     if (statusFilter !== 'All') {
//       result = result.filter((order) => order.status === statusFilter);
//     }

//     result.sort((a, b) =>
//       sortOrder === 'asc'
//         ? new Date(a.createdAt) - new Date(b.createdAt)
//         : new Date(b.createdAt) - new Date(a.createdAt)
//     );

//     setFilteredOrders(result);
//   }, [orders, searchQuery, statusFilter, sortOrder]);

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-[90vh] text-gray-500">
//         <Loader2 className="w-6 h-6 mr-2 animate-spin" />
//         Loading Orders...
//       </div>
//     );
//   }

//   if (!orders.length) {
//     return (
//       <div className="flex flex-col items-center justify-center h-[90vh] text-gray-400">
//         <PackageSearch className="w-12 h-12 mb-2" />
//         <p>No orders found</p>
//       </div>
//     );
//   }

//   return (
//     <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll">
//       <div className="md:p-10 p-4 space-y-6">
//         {/* 🔍 Filter + Sort Header */}
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sticky top-0 bg-white z-10 pb-2">
//           <h2 className="text-xl font-semibold text-gray-800">
//             Orders ({filteredOrders.length})
//           </h2>
//           <div className="flex flex-wrap gap-3 items-center">
//             {/* Search */}
//             <div className="flex items-center border rounded px-2 py-1">
//               <Search className="w-4 h-4 text-gray-500 mr-2" />
//               <input
//                 type="text"
//                 placeholder="Search customer..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="outline-none text-sm"
//               />
//             </div>

//             {/* Status Filter */}
//             <select
//               className="border rounded px-2 py-1 text-sm"
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e.target.value)}
//             >
//               <option value="All">All</option>
//               <option>Order Placed</option>
//               <option>Processing</option>
//               <option>Shipped</option>
//               <option>Out for Delivery</option>
//               <option>Delivered</option>
//             </select>

//             {/* Sort */}
//             <select
//               className="border rounded px-2 py-1 text-sm"
//               value={sortOrder}
//               onChange={(e) => setSortOrder(e.target.value)}
//             >
//               <option value="desc">Newest First</option>
//               <option value="asc">Oldest First</option>
//             </select>
//           </div>
//         </div>

//         {/* 🧾 Order Cards */}
//         {filteredOrders.map((order) => (
//           <div
//             key={order._id}
//             className="border border-gray-300 rounded-md p-4 flex flex-col gap-4 shadow-sm bg-white"
//           >
//             {/* Order Items */}
//             <div className="flex flex-col gap-3">
//               {order.items.map((item, index) => (
//                 <div key={index} className="flex items-center gap-4">
//                   <img
//                     src={item.product?.image?.[0] || assets.box_icon}
//                     alt="product"
//                     className="w-12 h-12 object-cover rounded border"
//                   />
//                   <div>
//                     <p className="font-medium text-sm">
//                       {item.product?.name}{' '}
//                       <span className="text-gray-500 font-normal">({item.unit?.label})</span>
//                     </p>
//                     <p className="text-sm text-gray-600">
//                       Qty: <span className="font-medium">{item.quantity}</span> | Price: {currency}
//                       {item.unit?.sellingPrice}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Address + Meta */}
//             <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-700">
//               <div>
//                 <p className="font-semibold">Shipping Address</p>
//                 <p>{order.address?.firstName} {order.address?.lastName}</p>
//                 <p>{order.address?.street}, {order.address?.city}</p>
//                 <p>{order.address?.state} - {order.address?.zipcode}</p>
//                 <p>{order.address?.phone}</p>
//               </div>

//               <div>
//                 <p><span className="font-semibold">Order Date:</span> {new Date(order.createdAt).toLocaleDateString()}</p>
//                 <p><span className="font-semibold">Payment:</span> {order.isPaid ? 'Paid' : 'Pending'}</p>
//                 <p><span className="font-semibold">Payment Method:</span> {order.paymentType}</p>
//                 <p><span className="font-semibold">Shipping Fee:</span> {currency}{order.shippingFee}</p>
//               </div>

//               <div className="flex flex-col justify-between">
//                 <p className="font-semibold text-lg text-black">Total: {currency}{order.amount}</p>

//                 {/* Status control with badge */}
//                 <div>
//                   <label className="block text-sm font-medium mb-1">Order Status:</label>
//                   <div className="flex gap-2 items-center">
//                     <select
//                       className="border border-gray-300 rounded px-3 py-1 text-sm w-full"
//                       value={order.status}
//                       onChange={(e) => handleStatusChange(order._id, e.target.value)}
//                       disabled={updatingOrderId === order._id}
//                     >
//                       <option>Order Placed</option>
//                       <option>Processing</option>
//                       <option>Shipped</option>
//                       <option>Out for Delivery</option>
//                       <option>Delivered</option>
//                     </select>
//                     {updatingOrderId === order._id && (
//                       <Loader2 className="w-4 h-4 animate-spin text-primary" />
//                     )}
//                   </div>
//                   <span
//                     className={`text-xs mt-1 font-medium px-2 py-1 rounded-full inline-block ${
//                       order.status === 'Delivered'
//                         ? 'bg-green-100 text-green-700'
//                         : order.status === 'Shipped'
//                         ? 'bg-blue-100 text-blue-700'
//                         : order.status === 'Processing'
//                         ? 'bg-yellow-100 text-yellow-700'
//                         : 'bg-gray-100 text-gray-700'
//                     }`}
//                   >
//                     {order.status}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Orders;


// import React, { useEffect, useState } from 'react';
// import { useAppContext } from '../../context/AppContext';
// import { assets } from '../../assets/assets';
// import toast from 'react-hot-toast';
// import { Loader2, PackageSearch, Search } from 'lucide-react';

// const Orders = () => {
//   const { currency, axios } = useAppContext();
//   const [orders, setOrders] = useState([]);
//   const [filteredOrders, setFilteredOrders] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [updatingOrderId, setUpdatingOrderId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [statusFilter, setStatusFilter] = useState('All');
//   const [sortOrder, setSortOrder] = useState('desc');

//   const fetchOrders = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get('/api/order/seller');
//       if (data.success) {
//         setOrders(data.orders);
//       } else {
//         toast.error(data.message || 'Failed to fetch orders');
//       }
//     } catch (error) {
//       toast.error(error.message || 'Server error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (orderId, newStatus) => {
//     const confirmChange = window.confirm(`Change status to "${newStatus}"?`);
//     if (!confirmChange) return;

//     try {
//       setUpdatingOrderId(orderId);
//       const { data } = await axios.put(`/api/order/status/${orderId}`, { status: newStatus });
//       if (data.success) {
//         toast.success('Status updated');
//         fetchOrders();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message || 'Error updating status');
//     } finally {
//       setUpdatingOrderId(null);
//     }
//   };

//   useEffect(() => {
//     let result = [...orders];

//     if (searchQuery) {
//       result = result.filter((order) =>
//         `${order.address?.firstName} ${order.address?.lastName}`
//           .toLowerCase()
//           .includes(searchQuery.toLowerCase())
//       );
//     }

//     if (statusFilter !== 'All') {
//       result = result.filter((order) => order.status === statusFilter);
//     }

//     result.sort((a, b) =>
//       sortOrder === 'asc'
//         ? new Date(a.createdAt) - new Date(b.createdAt)
//         : new Date(b.createdAt) - new Date(a.createdAt)
//     );

//     setFilteredOrders(result);
//   }, [orders, searchQuery, statusFilter, sortOrder]);

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-[90vh] text-gray-500">
//         <Loader2 className="w-6 h-6 mr-2 animate-spin" />
//         Loading Orders...
//       </div>
//     );
//   }

//   if (!orders.length) {
//     return (
//       <div className="flex flex-col items-center justify-center h-[90vh] text-gray-400">
//         <PackageSearch className="w-12 h-12 mb-2" />
//         <p>No orders found</p>
//       </div>
//     );
//   }

//   return (
//     <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll">
//       <div className="md:p-10 p-4 space-y-6">

//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sticky top-0 bg-white z-10 pb-2">
//           <h2 className="text-xl font-semibold text-gray-800">
//             Orders ({filteredOrders.length})
//           </h2>

//           <div className="flex flex-wrap gap-3 items-center">
//             <div className="flex items-center border rounded px-2 py-1">
//               <Search className="w-4 h-4 text-gray-500 mr-2" />
//               <input
//                 type="text"
//                 placeholder="Search customer..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="outline-none text-sm"
//               />
//             </div>

//             <select
//               className="border rounded px-2 py-1 text-sm"
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e.target.value)}
//             >
//               <option value="All">All</option>
//               <option>Order Placed</option>
//               <option>Processing</option>
//               <option>Shipped</option>
//               <option>Out for Delivery</option>
//               <option>Delivered</option>
//             </select>

//             <select
//               className="border rounded px-2 py-1 text-sm"
//               value={sortOrder}
//               onChange={(e) => setSortOrder(e.target.value)}
//             >
//               <option value="desc">Newest First</option>
//               <option value="asc">Oldest First</option>
//             </select>
//           </div>
//         </div>

//         {filteredOrders.map((order) => (
//           <div key={order._id} className="border border-gray-300 rounded-md p-4 flex flex-col gap-4 shadow-sm bg-white">

//             {/* ✅ FIXED HERE */}
//             {order.items.map((item, index) => (
//               <div key={index} className="flex items-center gap-4">
//                 <img
//                   src={item.product?.image?.[0] || assets.box_icon}
//                   className="w-12 h-12 object-cover rounded border"
//                 />

//                 <div>
//                   <p className="font-medium text-sm">
//                     {item.product?.name}{' '}
//                     <span className="text-gray-500">
//                       ({item.variant?.label || "N/A"})
//                     </span>
//                   </p>

//                   <p className="text-sm text-gray-600">
//                     Qty: {item.quantity} | Price: {currency}
//                     {item.variant?.offerPrice || 0}
//                   </p>
//                 </div>
//               </div>
//             ))}

//             <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-700">
//               <div>
//                 <p className="font-semibold">Shipping Address</p>
//                 <p>{order.address?.firstName} {order.address?.lastName}</p>
//                 <p>{order.address?.street}, {order.address?.city}</p>
//               </div>

//               <div>
//                 <p>Payment: {order.isPaid ? 'Paid' : 'Pending'}</p>
//                 <p>Method: {order.paymentType}</p>
//                 <p>Shipping: {currency}{order.shippingFee}</p>
//               </div>

//               <div>
//                 <p className="font-bold">Total: {currency}{order.amount}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Orders;

// import React, { useEffect, useState } from 'react';
// import { useAppContext } from '../../context/AppContext';
// import { assets } from '../../assets/assets';
// import toast from 'react-hot-toast';
// import { Loader2, PackageSearch, Search } from 'lucide-react';

// const Orders = () => {
//   const { currency, axios } = useAppContext();
//   const [orders, setOrders] = useState([]);
//   const [filteredOrders, setFilteredOrders] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [updatingOrderId, setUpdatingOrderId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [statusFilter, setStatusFilter] = useState('All');
//   const [sortOrder, setSortOrder] = useState('desc');

//   const fetchOrders = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get('/api/order/seller');
//       if (data.success) {
//         setOrders(data.orders);
//       } else {
//         toast.error(data.message || 'Failed to fetch orders');
//       }
//     } catch (error) {
//       toast.error(error.message || 'Server error');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleStatusChange = async (orderId, newStatus) => {
//     const confirmChange = window.confirm(`Change status to "${newStatus}"?`);
//     if (!confirmChange) return;

//     try {
//       setUpdatingOrderId(orderId);
//       const { data } = await axios.put(`/api/order/status/${orderId}`, { status: newStatus });
//       if (data.success) {
//         toast.success('Status updated');
//         fetchOrders();
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message || 'Error updating status');
//     } finally {
//       setUpdatingOrderId(null);
//     }
//   };

//   useEffect(() => {
//     let result = [...orders];

//     if (searchQuery) {
//       result = result.filter((order) =>
//         `${order.address?.firstName} ${order.address?.lastName}`
//           .toLowerCase()
//           .includes(searchQuery.toLowerCase())
//       );
//     }

//     if (statusFilter !== 'All') {
//       result = result.filter((order) => order.status === statusFilter);
//     }

//     result.sort((a, b) =>
//       sortOrder === 'asc'
//         ? new Date(a.createdAt) - new Date(b.createdAt)
//         : new Date(b.createdAt) - new Date(a.createdAt)
//     );

//     setFilteredOrders(result);
//   }, [orders, searchQuery, statusFilter, sortOrder]);

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-[90vh] text-gray-400">
//         <Loader2 className="w-6 h-6 mr-2 animate-spin" />
//         Loading Orders...
//       </div>
//     );
//   }

//   if (!orders.length) {
//     return (
//       <div className="flex flex-col items-center justify-center h-[90vh] text-gray-500">
//         <PackageSearch className="w-12 h-12 mb-2" />
//         <p>No orders found</p>
//       </div>
//     );
//   }

//   return (
//     <div className="flex-1 h-[95vh] overflow-y-scroll bg-[#0f1115] text-gray-200">
//       <div className="md:p-10 p-4 space-y-6">

//         {/* HEADER */}
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sticky top-0 bg-[#0f1115] z-10 pb-3">
//           <h2 className="text-2xl font-semibold">
//             Orders <span className="text-gray-400 text-lg">({filteredOrders.length})</span>
//           </h2>

//           <div className="flex flex-wrap gap-3 items-center">

//             {/* SEARCH */}
//             <div className="flex items-center bg-gray-800 px-3 py-2 rounded-lg">
//               <Search className="w-4 h-4 text-gray-400 mr-2" />
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="bg-transparent outline-none text-sm"
//               />
//             </div>

//             {/* FILTER */}
//             <select
//               className="bg-gray-800 px-3 py-2 rounded-lg text-sm"
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e.target.value)}
//             >
//               <option value="All">All</option>
//               <option>Order Placed</option>
//               <option>Processing</option>
//               <option>Shipped</option>
//               <option>Out for Delivery</option>
//               <option>Delivered</option>
//             </select>

//             {/* SORT */}
//             <select
//               className="bg-gray-800 px-3 py-2 rounded-lg text-sm"
//               value={sortOrder}
//               onChange={(e) => setSortOrder(e.target.value)}
//             >
//               <option value="desc">Newest</option>
//               <option value="asc">Oldest</option>
//             </select>

//           </div>
//         </div>

//         {/* ORDERS */}
//         {filteredOrders.map((order) => (
//           <div
//             key={order._id}
//             className="bg-[#1a1d24] border border-gray-700 rounded-xl p-5 space-y-4 shadow-md hover:shadow-xl transition"
//           >

//             {/* ITEMS */}
//             {order.items.map((item, index) => (
//               <div key={index} className="flex items-center gap-4">
//                 <img
//                   src={item.product?.image?.[0] || assets.box_icon}
//                   className="w-14 h-14 rounded-lg object-cover border border-gray-700"
//                 />

//                 <div>
//                   <p className="font-medium">
//                     {item.product?.name}
//                     <span className="text-gray-400 text-sm ml-2">
//                       ({item.variant?.label || "N/A"})
//                     </span>
//                   </p>

//                   <p className="text-sm text-gray-400">
//                     Qty: {item.quantity} • {currency}{item.variant?.offerPrice || 0}
//                   </p>
//                 </div>
//               </div>
//             ))}

//             {/* DETAILS */}
//             <div className="grid md:grid-cols-3 gap-4 text-sm">

//               <div>
//                 <p className="text-gray-400 mb-1">Customer</p>
//                 <p>{order.address?.firstName} {order.address?.lastName}</p>
//                 <p className="text-gray-500 text-xs">{order.address?.city}</p>
//               </div>

//               <div>
//                 <p className="text-gray-400 mb-1">Payment</p>
//                 <p>{order.paymentType}</p>
//                 <p className="text-gray-500 text-xs">
//                   {order.isPaid ? "Paid" : "Pending"}
//                 </p>
//               </div>

//               <div className="text-right">
//                 <p className="text-lg font-semibold text-white">
//                   {currency}{order.amount}
//                 </p>
//                 <p className="text-gray-500 text-xs">
//                   {new Date(order.createdAt).toLocaleDateString()}
//                 </p>
//               </div>

//             </div>

//             {/* STATUS */}
//             <div className="flex items-center justify-between pt-2 border-t border-gray-700">

//               <select
//                 className="bg-gray-800 px-3 py-1 rounded text-sm"
//                 value={order.status}
//                 onChange={(e) => handleStatusChange(order._id, e.target.value)}
//               >
//                 <option>Order Placed</option>
//                 <option>Processing</option>
//                 <option>Shipped</option>
//                 <option>Out for Delivery</option>
//                 <option>Delivered</option>
//               </select>

//               <span className="text-xs px-3 py-1 rounded-full bg-gray-700">
//                 {order.status}
//               </span>

//             </div>

//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Orders;

import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { assets } from '../../assets/assets';
import toast from 'react-hot-toast';
import { Loader2, PackageSearch, Search } from 'lucide-react';

const Orders = () => {
  const { currency, axios } = useAppContext();

  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);

  const [loading, setLoading] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('desc');

  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  // ================= FETCH ORDERS =================
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/order/seller');

      if (data.success) {
        setOrders(data.orders);
      } else {
        toast.error(data.message || 'Failed to fetch orders');
      }
    } catch (error) {
      toast.error(error.message || 'Server error');
    } finally {
      setLoading(false);
    }
  };

  // ================= UPDATE STATUS =================
  const handleStatusChange = async (orderId, newStatus) => {
    const confirmChange = window.confirm(`Change status to "${newStatus}"?`);
    if (!confirmChange) return;

    try {
      setUpdatingOrderId(orderId);

      const { data } = await axios.put(`/api/order/status/${orderId}`, {
        status: newStatus,
      });

      if (data.success) {
        toast.success('Status updated');
        fetchOrders();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || 'Error updating status');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // ================= FILTER + SEARCH =================
  useEffect(() => {
    let result = [...orders];

    // 🔍 Search (orderNumber + name)
    if (searchQuery) {
      result = result.filter((order) =>
        `${order.orderNumber || ''} ${order.address?.firstName} ${order.address?.lastName}`
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );
    }

    // 📦 Status filter
    if (statusFilter !== 'All') {
      result = result.filter((order) => order.status === statusFilter);
    }

    // 📅 Date filter
    const now = new Date();

    if (dateFilter !== 'All') {
      result = result.filter((order) => {
        const orderDate = new Date(order.createdAt);

        if (dateFilter === 'Today') {
          return orderDate.toDateString() === now.toDateString();
        }

        if (dateFilter === 'Week') {
          const weekAgo = new Date();
          weekAgo.setDate(now.getDate() - 7);
          return orderDate >= weekAgo;
        }

        if (dateFilter === 'Month') {
          const monthAgo = new Date();
          monthAgo.setMonth(now.getMonth() - 1);
          return orderDate >= monthAgo;
        }

        return true;
      });
    }

    // 🔄 Sort
    result.sort((a, b) =>
      sortOrder === 'asc'
        ? new Date(a.createdAt) - new Date(b.createdAt)
        : new Date(b.createdAt) - new Date(a.createdAt)
    );

    setFilteredOrders(result);
    setPage(1);
  }, [orders, searchQuery, statusFilter, sortOrder, dateFilter]);

  useEffect(() => {
    fetchOrders();
  }, []);

  // ================= PAGINATION =================
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedOrders = filteredOrders.slice(
    startIndex,
    startIndex + itemsPerPage
  );
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  // ================= LOADING =================
  if (loading) {
    return (
      <div className="flex items-center justify-center h-[90vh] text-gray-400">
        <Loader2 className="w-6 h-6 mr-2 animate-spin" />
        Loading Orders...
      </div>
    );
  }

  // ================= EMPTY =================
  if (!orders.length) {
    return (
      <div className="flex flex-col items-center justify-center h-[90vh] text-gray-500">
        <PackageSearch className="w-12 h-12 mb-2" />
        <p>No orders found</p>
      </div>
    );
  }

  return (
    <div className="flex-1 h-[95vh] overflow-y-scroll bg-[#0f1115] text-gray-200">
      <div className="md:p-10 p-4 space-y-6">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 sticky top-0 bg-[#0f1115] z-10 pb-3">
          <h2 className="text-2xl font-semibold">
            Orders <span className="text-gray-400 text-lg">({filteredOrders.length})</span>
          </h2>

          <div className="flex flex-wrap gap-3 items-center">

            {/* SEARCH */}
            <div className="flex items-center bg-gray-800 px-3 py-2 rounded-lg">
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Search Order / Customer"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none text-sm"
              />
            </div>

            {/* STATUS FILTER */}
            <select
              className="bg-gray-800 px-3 py-2 rounded-lg text-sm"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option>Order Placed</option>
              <option>Processing</option>
              <option>Shipped</option>
              <option>Out for Delivery</option>
              <option>Delivered</option>
            </select>

            {/* DATE FILTER */}
            <select
              className="bg-gray-800 px-3 py-2 rounded-lg text-sm"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="All">All Time</option>
              <option value="Today">Today</option>
              <option value="Week">This Week</option>
              <option value="Month">This Month</option>
            </select>

            {/* SORT */}
            <select
              className="bg-gray-800 px-3 py-2 rounded-lg text-sm"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="desc">Newest</option>
              <option value="asc">Oldest</option>
            </select>

          </div>
        </div>

        {/* ORDERS */}
        {paginatedOrders.map((order) => (
          <div
            key={order._id}
            className="bg-[#1a1d24] border border-gray-700 rounded-xl p-5 space-y-4 shadow-md hover:shadow-xl transition"
          >

            {/* ORDER NUMBER */}
            <p className="text-xs text-gray-400">
              {order.orderNumber || order._id}
            </p>

            {/* ITEMS */}
            {order.items.map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <img
                  src={item.product?.image?.[0] || assets.box_icon}
                  className="w-14 h-14 rounded-lg object-cover border border-gray-700"
                />

                <div>
                  <p className="font-medium">
                    {item.product?.name}
                    <span className="text-gray-400 text-sm ml-2">
                      ({item.variant?.label || "N/A"})
                    </span>
                  </p>

                  <p className="text-sm text-gray-400">
                    Qty: {item.quantity} • {currency}{item.variant?.offerPrice || 0}
                  </p>
                </div>
              </div>
            ))}

            {/* DETAILS */}
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-gray-400 mb-1">Customer</p>
                <p>{order.address?.firstName} {order.address?.lastName}</p>
                <p className="text-gray-500 text-xs">{order.address?.city}</p>
              </div>

              <div>
                <p className="text-gray-400 mb-1">Payment</p>
                <p>{order.paymentType}</p>
                <p className="text-gray-500 text-xs">
                  {order.isPaid ? "Paid" : "Pending"}
                </p>
              </div>

              <div className="text-right">
                <p className="text-lg font-semibold text-white">
                  {currency}{order.amount}
                </p>
                <p className="text-gray-500 text-xs">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* STATUS */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-700">
              <select
                className="bg-gray-800 px-3 py-1 rounded text-sm"
                value={order.status}
                onChange={(e) =>
                  handleStatusChange(order._id, e.target.value)
                }
                disabled={updatingOrderId === order._id}
              >
                <option>Order Placed</option>
                <option>Processing</option>
                <option>Shipped</option>
                <option>Out for Delivery</option>
                <option>Delivered</option>
              </select>

              <span className="text-xs px-3 py-1 rounded-full bg-gray-700">
                {order.status}
              </span>
            </div>

          </div>
        ))}

        {/* PAGINATION */}
        <div className="flex justify-center gap-3 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 bg-gray-800 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-sm">
            Page {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 bg-gray-800 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>

      </div>
    </div>
  );
};

export default Orders;
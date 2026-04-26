import React, { useEffect, useState } from 'react';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
import OrderTrackingModal from '../components/OrderTrackingModal';

const steps = ["Ordered", "Processing", "Shipped", "Out for Delivery", "Delivered"];

const Orders = () => {
  const { currency, axios } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeOrder, setActiveOrder] = useState(null);
  // ================= FETCH ORDERS =================
  const fetchOrders = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get('/order/user', {
        withCredentials: true,
      });
      // const { data } = await axios.get('/api/order/user', {
      //   withCredentials: true,
      // });

      console.log("ORDERS:", data);

      if (data.success) {
        setOrders(data.orders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ================= SEARCH =================
  const filteredOrders = orders.filter(order =>
    order.items?.some(item =>
      item?.product?.name?.toLowerCase().includes(searchTerm.trim().toLowerCase())
    )
  );

  // ================= UI =================
  return (
    <div className="scrollbar flex-1 min-h-screen overflow-y-auto bg-gradient-to-b from-gray-900 to-gray-950 text-gray-200">

      <div className="p-4 sm:p-6 md:p-10 space-y-6">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-lg font-semibold text-gray-100">My Orders</h2>

          <input
            type="text"
            placeholder="Search by product name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-64 px-4 py-2 border border-gray-700 bg-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-600 text-sm text-gray-200 placeholder-gray-400"
          />
        </div>

        {/* ORDERS */}
        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : filteredOrders.length === 0 ? (
          <p className="text-gray-400">
            No matching orders found{searchTerm ? ` for "${searchTerm}"` : ''}.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">

            {filteredOrders.map((order, index) => {
              const statusHistory =
                Array.isArray(order.statusTimeline) && order.statusTimeline.length
                  ? order.statusTimeline
                  : [{
                      status: order.status || "Ordered",
                      timestamp: order.updatedAt || order.createdAt || new Date().toISOString(),
                    }];

              return (
                <div
                  key={index}
                  className="border border-gray-800 rounded-xl p-4 sm:p-5 space-y-4 bg-gray-900 shadow-lg hover:shadow-xl transition-all"
                >

                  {/* ORDER SUMMARY */}
                  <div className="flex flex-col sm:flex-row sm:flex-wrap sm:justify-between gap-2 text-sm font-medium text-gray-300">
                    {/* <span>Order ID: {order._id}</span> */}
                    <span>Order ID: {order.orderNumber}</span>
                    <span>Payment: {order.paymentType}</span>
                    <span>Total: {currency}{order.amount}</span>
                  </div>

                  <div className="space-y-3 max-h-28 overflow-y-auto pr-1">
  {order.items?.map((item, i) => {
    
    // 🛑 Prevent crash (VERY IMPORTANT)
    if (!item?.product || typeof item.product === "string") {
      return (
        <div
          key={i}
          className="p-3 border border-gray-800 rounded-lg bg-gray-800 text-gray-400 text-sm"
        >
          Product not available
        </div>
      );
    }

    return (
      <div
        key={i}
        className="flex items-center gap-3 p-3 border border-gray-800 rounded-lg bg-gray-800"
      >
        {/* ✅ SAFE IMAGE */}
        <img
          src={item?.product?.image?.[0] || "/placeholder.png"}
          alt={item?.product?.name || "product"}
          className="w-12 h-12 sm:w-14 sm:h-14 object-contain bg-gray-700 rounded-md p-1 flex-shrink-0"
        />

        {/* ✅ INFO */}
        <div className="flex-1">
          <h4 className="text-sm font-medium text-gray-100 line-clamp-2">
            {item?.product?.name || "Product"}
          </h4>

          <p className="text-xs text-gray-400">
            {item?.variant?.label || "Default"}
          </p>

          <p className="text-xs text-gray-400">
            x{item?.quantity || 0}
          </p>
        </div>

        {/* ✅ PRICE */}
        <span className="text-sm font-semibold text-gray-100">
          {currency}{(item?.variant?.offerPrice || 0) * (item?.quantity || 0)}
        </span>
      </div>
    );
  })}
</div>

                  {/* PRICE DETAILS */}
                  <div className="pt-4 space-y-2">
                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Subtotal</span>
                      <span>{currency}{order.amount - order.shippingFee}</span>
                    </div>

                    <div className="flex justify-between text-sm text-gray-400">
                      <span>Shipping</span>
                      <span>{currency}{order.shippingFee || 0}</span>
                    </div>

                    <div className="flex justify-between text-base font-semibold text-gray-100">
                      <span>Total</span>
                      <span>{currency}{order.amount}</span>
                    </div>
                  </div>

                  {/* BUTTON */}
                  <div className="mt-4">
                    <button
                      onClick={() => setActiveOrder(order)}
                      className="w-full text-sm px-4 py-3 font-medium bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-md hover:from-gray-600 hover:to-gray-700 transition"
                    >
                      Track Order
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL */}
      {activeOrder && (
        <OrderTrackingModal
          order={activeOrder}
          onClose={() => setActiveOrder(null)}
        />
      )}
    </div>
  );
};

export default Orders;

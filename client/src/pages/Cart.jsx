import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";
// import axios from "axios";
import { getDistanceFromLatLonInKm } from "../utils/distance";

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    removeFromCart,
    getCartCount,
    updateCartItem,
    navigate,
    getCartAmount,
    axios,
    user,
    setCartItems,
    deliveryDistance,
    setDeliveryDistance,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");

  // ================= CART =================
  const getCart = () => {
    let tempArray = [];

    for (const item of cartItems) {
      const product = products.find((p) => p._id === item.productId);

      if (product) {
        tempArray.push({
          ...product,
          variant:
            typeof item.variant === "string"
              ? product.variants.find((v) => v.label === item.variant)
              : item.variant,
          quantity: item.quantity,
        });
      }
    }

    setCartArray(tempArray);
  };

  // ================= ADDRESS =================
  const getUserAddress = async () => {
    try {
      const { data } = await axios.get("/api/address/get");

      if (data.success) {
        setAddresses(data.addresses);

        // ✅ SAFETY FIX
        if (data.addresses.length > 0) {
          setSelectedAddress(data.addresses[0]);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ================= SHIPPING =================
  const getShippingFee = () => {
    const amount = getCartAmount();

    if (amount >= 149) return 0;

    switch (deliveryDistance) {
      case 1:
        return 10;
      case 2:
        return 15;
      case 3:
        return 20;
      case 4:
        return 25;
      default:
        return 0;
    }
  };

  // ================= ORDER =================
  const placeOrder = async () => {
    if (!selectedAddress?._id)
      return toast.error("Please select an address");

    if (deliveryDistance > 4) {
      return toast.error("Not Deliverable at this location");
    }

    const shippingFee = getShippingFee();
    const cartAmount = getCartAmount();
    const totalAmount = cartAmount + shippingFee;
    try {
  if (paymentOption === "COD") {
    const { data } = await axios.post(
      "/api/order/cod",
      {
        // ❌ removed userId
        userId: user._id,
        items: cartArray.map((item) => ({
          product: item._id,
          variant: item.variant,
          quantity: item.quantity,
        })),
        address: selectedAddress._id,
        shippingFee,
        amount: totalAmount,
      },
      {
        withCredentials: true, // ✅ IMPORTANT
      }
    );

    if (data.success) {
      if (data.whatsappLinks?.length) {
        window.open(data.whatsappLinks[0], "_blank"); // open admin
      }

      toast.success(data.message);
      setCartItems([]);
      navigate("/my-orders");
    } else {
      toast.error(data.message);
    }
  } else {
    const { data } = await axios.post(
      "/api/order/razorpay",
      {
        // ❌ removed userId
        userId: user._id,
        items: cartArray.map((item) => ({
          product: item._id,
          variant: item.variant,
          quantity: item.quantity,
        })),
        address: selectedAddress._id,
        shippingFee,
        amount: totalAmount, // ⚠️ backend already multiplies *100
      },
      {
        withCredentials: true, // ✅ IMPORTANT
      }
    );

    if (data.success) {
      const razor = new window.Razorpay({
        key: data.razorpayKey,
        amount: data.amount,
        currency: data.currency,
        name: "Groberyy",
        order_id: data.orderId,
        handler: async (response) => {
          const verifyRes = await axios.post(
            "/api/order/verify",
            {
              ...response,
              orderDbId: data.orderDbId,
              // ❌ removed userId
            },
            {
              withCredentials: true, // ✅ IMPORTANT
            }
          );

          if (verifyRes.data.success) {
            toast.success("Payment Successful");
            setCartItems([]);
            navigate("/my-orders");
          } else {
            toast.error("Payment verification failed");
          }
        },
      });

      razor.open();
    }
  }
} catch (error) {
  toast.error(error.message);
}
    // try {
    //   if (paymentOption === "COD") {
    //     const { data } = await axios.post("/api/order/cod", {
    //       userId: user._id,
    //       items: cartArray.map((item) => ({
    //         product: item._id,
    //         variant: item.variant,
    //         quantity: item.quantity,
    //       })),
    //       address: selectedAddress._id, // ✅ FIXED
    //       shippingFee,
    //       amount: totalAmount,
    //     });

    //     if (data.success) {
    //       if (data.whatsappLink) {
    //         window.location.href = data.whatsappLink;
    //       }

    //       toast.success(data.message);
    //       setCartItems([]);
    //       navigate("/my-orders");
    //     } else {
    //       toast.error(data.message);
    //     }
    //   } else {
    //     const { data } = await axios.post("/api/order/razorpay", {
    //       userId: user._id,
    //       items: cartArray.map((item) => ({
    //         product: item._id,
    //         variant: item.variant,
    //         quantity: item.quantity,
    //       })),
    //       address: selectedAddress._id,
    //       shippingFee,
    //       amount: Math.round(totalAmount * 100),
    //     });

    //     if (data.success) {
    //       const razor = new window.Razorpay({
    //         key: data.razorpayKey,
    //         amount: data.amount,
    //         currency: data.currency,
    //         name: "Groberyy",
    //         order_id: data.orderId,
    //         handler: async (response) => {
    //           const verifyRes = await axios.post("/api/order/verify", {
    //             ...response,
    //             orderDbId: data.orderDbId,
    //             userId: user._id,
    //           });

    //           if (verifyRes.data.success) {
    //             toast.success("Payment Successful");
    //             setCartItems([]);
    //             navigate("/my-orders");
    //           } else {
    //             toast.error("Payment verification failed");
    //           }
    //         },
    //       });

    //       razor.open();
    //     }
    //   }
    // } catch (error) {
    //   toast.error(error.message);
    // }
  };

  // ================= DELIVERY =================
  const renderShippingFee = () => {
    if (deliveryDistance > 4 || !Number.isFinite(deliveryDistance)) {
      return <span className="text-red-600">Not Deliverable</span>;
    }

    if (getCartAmount() >= 149) {
      return <span className="text-green-600">Free</span>;
    }

    return <span>{`₹${getShippingFee()}`}</span>;
  };

  // ================= EFFECTS =================
  useEffect(() => {
    if (products.length > 0 && cartItems) getCart();
  }, [products, cartItems]);

  useEffect(() => {
    if (user) getUserAddress();
  }, [user]);

  useEffect(() => {
    if (selectedAddress?.latitude && selectedAddress?.longitude) {
      const centerLat = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LAT);
      const centerLng = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LNG);

      const distance = getDistanceFromLatLonInKm(
        centerLat,
        centerLng,
        selectedAddress.latitude,
        selectedAddress.longitude
      );

      setDeliveryDistance(Math.round(distance));
    } else {
      setDeliveryDistance(undefined);
    }
  }, [selectedAddress]);

  // ================= UI =================
  return products.length > 0 && cartItems ? (
    <div className="flex flex-col md:flex-row mt-16">

      {/* LEFT */}
      <div className="flex-1 max-w-4xl">
        <h1 className="text-3xl font-medium mb-6">
          Shopping Cart{" "}
          <span className="text-sm text-primary">
            {getCartCount()} Items
          </span>
        </h1>

        <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 pb-3">
          <p>Product Details</p>
          <p className="text-center">Subtotal</p>
          <p className="text-center">Action</p>
        </div>

        {cartArray.map((product, index) => (
          <div key={index} className="grid grid-cols-[2fr_1fr_1fr] items-center pt-3">

            <div className="flex gap-4 items-center">
              <img src={product.image[0]} className="w-20 h-20 rounded" />

              <div>
                <p>{product.name}</p>

                <p className="text-sm text-gray-400">
                  Weight: {product.variant?.label || "N/A"}
                </p>

                <div className="flex items-center gap-2">
                  <span>Qty:</span>
                  <select
                    value={product.quantity}
                    onChange={(e) =>
                      updateCartItem({
                        productId: product._id,
                        variant: product.variant,
                        quantity: Number(e.target.value),
                      })
                    }
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <p className="text-center">
              {currency}
              {(product.variant?.offerPrice || 0) * product.quantity}
            </p>

            <button
              onClick={() => removeFromCart(product._id, product.variant)}
              className="mx-auto"
            >
              <img src={assets.remove_icon} className="w-6 h-6" />
            </button>
          </div>
        ))}
      </div>

      {/* RIGHT (ORDER SUMMARY SAME) */}
      <div className="max-w-[360px] w-full bg-gray-800 p-5 max-md:mt-16 border border-gray-300/70">
  <h2 className="text-xl font-medium">Order Summary</h2>
  <hr className="border-gray-300 my-5" />

  {/* ADDRESS */}
  <div className="mb-6">
    <p className="text-sm font-medium uppercase">📍Delivery Address</p>

    <div className="relative flex justify-between items-start mt-2">
      <p className="text-gray-400 text-sm leading-5">
        {selectedAddress
          ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}`
          : "No address found"}
      </p>

      <button
        onClick={() => setShowAddress(!showAddress)}
        className="text-primary text-sm hover:underline cursor-pointer"
      >
        Change
      </button>

      {showAddress && (
        <div className="absolute top-12 bg-white border border-gray-300 text-sm w-full z-10 max-h-48 overflow-y-auto rounded shadow">
          {addresses.map((address, index) => (
            <p
              key={index}
              onClick={() => {
                setSelectedAddress(address);
                setShowAddress(false);
              }}
              className="text-gray-600 p-2 hover:bg-gray-100 cursor-pointer"
            >
              {address.street}, {address.city}, {address.state},{" "}
              {address.country}
            </p>
          ))}

          <p
            onClick={() => navigate("/add-address")}
            className="text-primary text-center cursor-pointer p-2 hover:bg-primary/10"
          >
            + Add address
          </p>
        </div>
      )}
    </div>

    {/* PAYMENT */}
    <p className="text-sm font-medium uppercase mt-6">💳Payment Method</p>
    <select
      onChange={(e) => setPaymentOption(e.target.value)}
      className="w-full border border-gray-300 bg-gray-900 px-3 py-2 mt-2 outline-none text-white"
    >
      <option value="COD">Cash On Delivery</option>
      <option value="Online">Online Payment</option>
    </select>
  </div>

  <hr className="border-gray-300" />

  {/* PRICE DETAILS */}
  <div className="text-gray-400 mt-4 space-y-3 text-sm">

    {/* PRICE */}
    <p className="flex justify-between">
      <span>💰Price</span>
      <span>
        {currency}
        {getCartAmount()}
      </span>
    </p>

    {/* DELIVERY */}
    <p className="flex justify-between">
      <span>🏍️Delivery Charge</span>
      <span>{renderShippingFee()}</span>
    </p>

    {/* FREE DELIVERY */}
    {getCartAmount() >= 149 && deliveryDistance <= 4 && (
      <p className="text-green-500 text-xs">
        🎉 You are eligible for free delivery
      </p>
    )}

    {/* TAX */}
    <p className="flex justify-between">
      <span>🧾Tax</span>
      <span>No Tax</span>
    </p>

    {/* TOTAL */}
    <p className="flex justify-between text-lg font-semibold text-white pt-2 border-t border-gray-700">
      <span>🛒Total Amount</span>
      <span>
        {currency}
        {(getCartAmount() + getShippingFee()).toFixed(2)}
      </span>
    </p>
  </div>

  {/* BUTTON */}
  <button
    onClick={placeOrder}
    disabled={deliveryDistance > 4 || deliveryDistance === undefined}
    className={`w-full py-3 mt-6 bg-primary text-white font-medium transition 
      ${deliveryDistance > 4 || deliveryDistance === undefined
        ? "opacity-50 cursor-not-allowed"
        : "hover:bg-primary-dull cursor-pointer"
      }`}
  >
    {paymentOption === "COD" ? "Place Order" : "Proceed to Checkout"}
  </button>
</div>
    </div>
  ) : null;
};

export default Cart;

// import { useEffect, useState } from "react";
// import { useAppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";
// import toast from "react-hot-toast";
// import { getDistanceFromLatLonInKm } from "../utils/distance";

// const Cart = () => {
//     const {
//         products,
//         currency,
//         cartItems,
//         removeFromCart,
//         getCartCount,
//         updateCartItem,
//         navigate,
//         getCartAmount,
//         axios,
//         user,
//         setCartItems,
//         deliveryDistance,
//         setDeliveryDistance,
//     } = useAppContext();

//     const [cartArray, setCartArray] = useState([]);
//     const [addresses, setAddresses] = useState([]);
//     const [showAddress, setShowAddress] = useState(false);
//     const [selectedAddress, setSelectedAddress] = useState(null);
//     const [paymentOption, setPaymentOption] = useState("COD");

//     // ✅ FIXED: variant mapping
//     const getCart = () => {
//         let tempArray = [];
//         for (const item of cartItems) {
//             const product = products.find((p) => p._id === item.productId);
//             if (product) {
//                 tempArray.push({
//                     ...product,
//                     variant:
//                         typeof item.variant === "string"
//                             ? product.variants.find(v => v.label === item.variant)
//                             : item.variant,
//                     quantity: item.quantity,
//                 });
//             }
//         }
//         setCartArray(tempArray);
//     };

//     const getUserAddress = async () => {
//         try {
//             const { data } = await axios.get("/api/address/get");
//             if (data.success) {
//                 setAddresses(data.addresses);
//                 if (data.addresses.length > 0) {
//                     setSelectedAddress(data.addresses[0]);
//                 }
//             } else {
//                 toast.error(data.message);
//             }
//         } catch (error) {
//             toast.error(error.message);
//         }
//     };

//     const getShippingFee = () => {
//         const amount = getCartAmount();
//         if (amount >= 149) return 0;

//         switch (deliveryDistance) {
//             case 1: return 10;
//             case 2: return 15;
//             case 3: return 20;
//             case 4: return 25;
//             default: return 0;
//         }
//     };

//     const placeOrder = async () => {
//         if (!selectedAddress) return toast.error("Please select an address");

//         if (deliveryDistance > 4) {
//             return toast.error("Not Deliverable at this location");
//         }

//         const shippingFee = getShippingFee();
//         const cartAmount = getCartAmount();
//         const totalAmount = cartAmount + shippingFee;

//         try {
//             if (paymentOption === "COD") {
//                 const { data } = await axios.post("/api/order/cod", {
//                     userId: user._id,
//                     items: cartArray
//                         .filter(
//                             (item) =>
//                                 item.variant &&
//                                 typeof item.variant.offerPrice === "number"
//                         )
//                         .map((item) => ({
//                             product: item._id,
//                             variant: {
//                                 label: item.variant?.label,
//                                 price: item.variant?.price,
//                                 offerPrice: item.variant?.offerPrice,
//                             },
//                             quantity: item.quantity,
//                         })),
//                     address: selectedAddress._id,
//                     shippingFee,
//                     amount: totalAmount,
//                 });

//                 if (data.success) {
//                     if (data.whatsappLink) {
//                         window.location.href = data.whatsappLink;
//                     }

//                     toast.success(data.message);
//                     setCartItems([]);
//                     navigate("/my-orders");
//                 } else {
//                     toast.error(data.message);
//                 }

//             } else {
//                 const { data } = await axios.post("/api/order/razorpay", {
//                     userId: user._id,
//                     items: cartArray
//                         .filter(
//                             (item) =>
//                                 item.variant &&
//                                 typeof item.variant.offerPrice === "number"
//                         )
//                         .map((item) => ({
//                             product: item._id,
//                             variant: {
//                                 label: item.variant?.label,
//                                 price: item.variant?.price,
//                                 offerPrice: item.variant?.offerPrice,
//                             },
//                             quantity: item.quantity,
//                         })),
//                     address: selectedAddress._id,
//                     shippingFee,
//                     amount: Math.round(totalAmount * 100), // ✅ FIX
//                 });

//                 if (data.success) {
//                     const options = {
//                         key: data.razorpayKey,
//                         amount: data.amount,
//                         currency: data.currency,
//                         name: "Groberyy",
//                         description: "Order Payment",
//                         order_id: data.orderId,
//                         handler: async function (response) {
//                             const verifyRes = await axios.post("/api/order/verify", {
//                                 razorpay_order_id: response.razorpay_order_id,
//                                 razorpay_payment_id: response.razorpay_payment_id,
//                                 razorpay_signature: response.razorpay_signature,
//                                 orderDbId: data.orderDbId,
//                                 userId: user._id,
//                             });

//                             if (verifyRes.data.success) {
//                                 toast.success("Payment Successful");
//                                 setCartItems([]);
//                                 navigate("/my-orders");
//                             } else {
//                                 toast.error("Payment verification failed");
//                             }
//                         },
//                         prefill: {
//                             name: user.name,
//                             email: user.email,
//                             contact: user.phone || "",
//                         },
//                         theme: {
//                             color: "#53a20e",
//                         },
//                     };

//                     if (!window.Razorpay) return toast.error("Razorpay SDK not loaded");

//                     const razor = new window.Razorpay(options);
//                     razor.open();
//                 } else {
//                     toast.error(data?.message || "Payment initiation failed");
//                 }
//             }
//         } catch (error) {
//             toast.error(error.message || "Order failed");
//         }
//     };

//     const renderShippingFee = () => {
//         if (deliveryDistance > 4 || !Number.isFinite(deliveryDistance)) {
//             return <span className="text-red-600">Not Deliverable</span>;
//         }

//         if (getCartAmount() >= 149) {
//             return <span className="text-green-600">Free</span>;
//         }

//         return <span>{`₹${getShippingFee()}`}</span>;
//     };

//     useEffect(() => {
//         if (products.length > 0 && cartItems) getCart();
//     }, [products, cartItems]);

//     useEffect(() => {
//         if (user) getUserAddress();
//     }, [user]);

//     useEffect(() => {
//         if (selectedAddress?.latitude && selectedAddress?.longitude) {
//             const centerLat = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LAT);
//             const centerLng = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LNG);

//             const distance = getDistanceFromLatLonInKm(
//                 centerLat,
//                 centerLng,
//                 selectedAddress.latitude,
//                 selectedAddress.longitude
//             );

//             setDeliveryDistance(Math.round(distance));
//         } else {
//             setDeliveryDistance(undefined);
//         }
//     }, [selectedAddress]);

//     return products.length > 0 && cartItems ? (
//         <div className="flex flex-col md:flex-row mt-16">

//             <div className="flex-1 max-w-4xl">
//                 <h1 className="text-3xl font-medium mb-6">
//                     Shopping Cart <span className="text-sm text-primary">{getCartCount()} Items</span>
//                 </h1>

//                 <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
//                     <p>Product Details</p>
//                     <p className="text-center">Subtotal</p>
//                     <p className="text-center">Action</p>
//                 </div>

//                 {cartArray.map((product, index) => (
//                     <div key={index} className="grid grid-cols-[2fr_1fr_1fr] items-center pt-3">

//                         <div className="flex items-center gap-4">
//                             <img src={product.image[0]} className="w-20 h-20 rounded" />

//                             <div>
//                                 <p className="font-semibold">{product.name}</p>

//                                 <p className="text-sm text-gray-400">
//                                     Weight: {product.variant?.label || "N/A"}
//                                 </p>

//                                 <div className="flex items-center gap-2">
//                                     <span>Qty:</span>
//                                     <select
//                                         value={product.quantity}
//                                         onChange={(e) =>
//                                             updateCartItem({
//                                                 productId: product._id,
//                                                 variant: product.variant,
//                                                 quantity: Number(e.target.value),
//                                             })
//                                         }
//                                     >
//                                         {Array.from({ length: Math.max(product.quantity, 9) }, (_, i) => (
//                                             <option key={i} value={i + 1}>{i + 1}</option>
//                                         ))}
//                                     </select>
//                                 </div>
//                             </div>
//                         </div>

//                         <p className="text-center">
//                             {currency}{(product.variant?.offerPrice || 0) * product.quantity}
//                         </p>

//                         <button
//                             onClick={() => removeFromCart(product._id, product.variant)}
//                             className="cursor-pointer mx-auto"
//                         >
//                             <img src={assets.remove_icon} className="w-6 h-6" />
//                         </button>
//                     </div>
//                 ))}

//                 <button onClick={() => { navigate("/products"); scrollTo(0, 0); }} className="group cursor-pointer flex items-center mt-8 gap-2 text-primary font-medium">
//                     <img className="group-hover:-translate-x-1 transition" src={assets.arrow_right_icon_colored} />
//                     Continue Shopping
//                 </button>
//             </div>

//             {/* ✅ ORDER SUMMARY UNCHANGED */}
//             <div className="max-w-[360px] w-full bg-gray-800 p-5 max-md:mt-16 border border-gray-300/70">
//                 <h2 className="text-xl font-medium">Order Summary</h2>
//                 <hr className="border-gray-300 my-5" />

//                 <div className="mb-6">
//                     <p className="text-sm font-medium uppercase">📍Delivery Address</p>
//                     <p className="text-gray-500">
//                         {selectedAddress ? `${selectedAddress.street}, ${selectedAddress.city}` : "No address found"}
//                     </p>

//                     <p className="text-sm font-medium uppercase mt-6">💳Payment Method</p>
//                     <select onChange={e => setPaymentOption(e.target.value)} className="w-full border bg-gray-900 px-3 py-2 mt-2">
//                         <option value="COD">Cash On Delivery</option>
//                         <option value="Online">Online Payment</option>
//                     </select>
//                 </div>

//                 <hr className="border-gray-300" />

//                 <div className="text-gray-500 mt-4 space-y-2">
//                     <p className="flex justify-between">
//                         <span>💰Price</span><span>{currency}{getCartAmount()}</span>
//                     </p>

//                     <p className="flex justify-between">
//                         <span>🏍️Delivery</span>
//                         <span>{renderShippingFee()}</span>
//                     </p>

//                     <p className="flex justify-between text-lg font-medium mt-3">
//                         <span>Total</span>
//                         <span>{currency}{(getCartAmount() + getShippingFee()).toFixed(2)}</span>
//                     </p>
//                 </div>

//                 <button
//                     onClick={placeOrder}
//                     className="w-full py-3 mt-6 bg-primary text-white"
//                 >
//                     Checkout
//                 </button>
//             </div>

//         </div>
//     ) : null;
// };

// export default Cart;

// import { useEffect, useState } from "react";
// import { useAppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";
// import toast from "react-hot-toast";
// import { getDistanceFromLatLonInKm } from "../utils/distance";

// const Cart = () => {
//     const {
//         products,
//         currency,
//         cartItems,
//         removeFromCart,
//         getCartCount,
//         updateCartItem,
//         navigate,
//         getCartAmount,
//         axios,
//         user,
//         setCartItems,
//         deliveryDistance,
//         setDeliveryDistance,
//     } = useAppContext();

//     const [cartArray, setCartArray] = useState([]);
//     const [addresses, setAddresses] = useState([]);
//     const [showAddress, setShowAddress] = useState(false);
//     const [selectedAddress, setSelectedAddress] = useState(null);
//     const [paymentOption, setPaymentOption] = useState("COD");

//     // ✅ FIXED: unit → variant mapping
//     const getCart = () => {
//         let tempArray = [];
//         for (const item of cartItems) {
//             const product = products.find((p) => p._id === item.productId);
//             if (product) {
//                 tempArray.push({
//                     ...product,
//                     variant:
//                         typeof item.variant === "string"
//                             ? product.variants.find(v => v.label === item.variant)
//                             : item.variant,
//                     quantity: item.quantity,
//                 });
//             }
//         }
//         setCartArray(tempArray);
//     };

//     const getUserAddress = async () => {
//         try {
//             const { data } = await axios.get("/api/address/get");
//             if (data.success) {
//                 setAddresses(data.addresses);
//                 if (data.addresses.length > 0) {
//                     setSelectedAddress(data.addresses[0]);
//                 }
//             } else {
//                 toast.error(data.message);
//             }
//         } catch (error) {
//             toast.error(error.message);
//         }
//     };

//     const getShippingFee = () => {
//         const amount = getCartAmount();
//         if (amount >= 149) return 0;
//         switch (deliveryDistance) {
//             case 1: return 10;
//             case 2: return 15;
//             case 3: return 20;
//             case 4: return 25;
//             default: return 0;
//         }
//     };

//     const placeOrder = async () => {
//         if (!selectedAddress) return toast.error("Please select an address");

//         if (deliveryDistance > 4) {
//             return toast.error("Not Deliverable at this location");
//         }

//         const shippingFee = getShippingFee();
//         const cartAmount = getCartAmount();
//         const totalAmount = cartAmount + shippingFee;

//         try {
//             if (paymentOption === "COD") {
//                 const { data } = await axios.post("/api/order/cod", {
//                     userId: user._id,
//                     items: cartArray.map((item) => ({
//                         product: item._id,
//                         variant: {
//                             label: item.variant?.label,
//                             price: item.variant?.price,
//                             offerPrice: item.variant?.offerPrice,
//                         },
//                         quantity: item.quantity,
//                     })),
//                     address: selectedAddress._id,
//                     shippingFee,
//                     amount: totalAmount,
//                 });

//                 if (data.success) {
//                     if (data.whatsappLink) {
//                         window.location.href = data.whatsappLink;
//                     }
//                     toast.success(data.message);
//                     setCartItems([]);
//                     navigate("/my-orders");
//                 } else {
//                     toast.error(data.message);
//                 }

//             } else {
//                 const { data } = await axios.post("/api/order/razorpay", {
//                     userId: user._id,
//                     items: cartArray.map((item) => ({
//                         product: item._id,
//                         variant: {
//                             label: item.variant?.label,
//                             price: item.variant?.price,
//                             offerPrice: item.variant?.offerPrice,
//                         },
//                         quantity: item.quantity,
//                     })),
//                     address: selectedAddress._id,
//                     shippingFee,
//                     amount: Math.round(totalAmount * 100), // ✅ FIXED
//                 });

//                 if (data.success) {
//                     const options = {
//                         key: data.razorpayKey,
//                         amount: data.amount,
//                         currency: data.currency,
//                         name: "Groberyy",
//                         description: "Order Payment",
//                         order_id: data.orderId,
//                         handler: async function (response) {
//                             const verifyRes = await axios.post("/api/order/verify", {
//                                 razorpay_order_id: response.razorpay_order_id,
//                                 razorpay_payment_id: response.razorpay_payment_id,
//                                 razorpay_signature: response.razorpay_signature,
//                                 orderDbId: data.orderDbId,
//                                 userId: user._id,
//                             });

//                             if (verifyRes.data.success) {
//                                 toast.success("Payment Successful");
//                                 setCartItems([]);
//                                 navigate("/my-orders");
//                             } else {
//                                 toast.error("Payment verification failed");
//                             }
//                         },
//                         prefill: {
//                             name: user.name,
//                             email: user.email,
//                             contact: user.phone || "",
//                         },
//                         theme: {
//                             color: "#53a20e",
//                         },
//                     };

//                     if (!window.Razorpay) return toast.error("Razorpay SDK not loaded");

//                     const razor = new window.Razorpay(options);
//                     razor.open();
//                 } else {
//                     toast.error(data?.message || "Payment initiation failed");
//                 }
//             }
//         } catch (error) {
//             toast.error(error.message || "Order failed");
//         }
//     };

//     const renderShippingFee = () => {
//         if (deliveryDistance > 4 || !Number.isFinite(deliveryDistance)) {
//             return <span className="text-red-600">Not Deliverable</span>;
//         }

//         if (getCartAmount() >= 149) {
//             return <span className="text-green-600">Free</span>;
//         }

//         return <span>{`₹${getShippingFee()}`}</span>;
//     };

//     useEffect(() => {
//         if (products.length > 0 && cartItems) getCart();
//     }, [products, cartItems]);

//     useEffect(() => {
//         if (user) getUserAddress();
//     }, [user]);

//     useEffect(() => {
//         if (selectedAddress?.latitude && selectedAddress?.longitude) {
//             const centerLat = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LAT);
//             const centerLng = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LNG);
//             const distance = getDistanceFromLatLonInKm(centerLat, centerLng, selectedAddress.latitude, selectedAddress.longitude);
//             setDeliveryDistance(Math.round(distance));
//         } else {
//             setDeliveryDistance(undefined);
//         }
//     }, [selectedAddress]);

//     return products.length > 0 && cartItems ? (
//         <div className="flex flex-col md:flex-row mt-16">
//             <div className="flex-1 max-w-4xl">
//                 <h1 className="text-3xl font-medium mb-6">
//                     Shopping Cart <span className="text-sm text-primary">{getCartCount()} Items</span>
//                 </h1>

//                 <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
//                     <p>Product Details</p>
//                     <p className="text-center">Subtotal</p>
//                     <p className="text-center">Action</p>
//                 </div>

//                 {cartArray.map((product, index) => (
//                     <div key={index} className="grid grid-cols-[2fr_1fr_1fr] items-center pt-3">

//                         <div className="flex items-center gap-4">
//                             <img src={product.image[0]} className="w-20 h-20 rounded" />

//                             <div>
//                                 <p>{product.name}</p>
//                                 <p className="text-sm text-gray-400">
//                                     Variant: {product.variant?.label || "N/A"}
//                                 </p>

//                                 <div className="flex items-center gap-2">
//                                     <span>Qty:</span>
//                                     <select
//                                         value={product.quantity}
//                                         onChange={(e) =>
//                                             updateCartItem({
//                                                 productId: product._id,
//                                                 variant: product.variant,
//                                                 quantity: Number(e.target.value),
//                                             })
//                                         }
//                                     >
//                                         {[1,2,3,4,5].map(n => (
//                                             <option key={n} value={n}>{n}</option>
//                                         ))}
//                                     </select>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* ✅ FIXED PRICE */}
//                         <p className="text-center">
//                             {currency}{(product.variant?.offerPrice || 0) * product.quantity}
//                         </p>

//                         <button
//                             onClick={() => removeFromCart(product._id, product.variant)}
//                             className="mx-auto text-red-500"
//                         >
//                             ❌
//                         </button>
//                     </div>
//                 ))}

//             </div>

//             {/* RIGHT PANEL */}
//             <div className="w-[300px] p-4 border ml-6">
//                 <h2>Summary</h2>

//                 <p>Price: {currency}{getCartAmount()}</p>
//                 <p>Delivery: {renderShippingFee()}</p>

//                 <h3>
//                     Total: {currency}{(getCartAmount() + getShippingFee()).toFixed(2)}
//                 </h3>

//                 <select onChange={(e) => setPaymentOption(e.target.value)}>
//                     <option value="COD">COD</option>
//                     <option value="Online">Online</option>
//                 </select>

//                 <button
//                     onClick={placeOrder}
//                     className="bg-black text-white w-full py-2 mt-4"
//                 >
//                     Checkout
//                 </button>
//             </div>
//         </div>
//     ) : null;
// };

// export default Cart;


// import { useEffect, useState } from "react";
// import { useAppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";
// import toast from "react-hot-toast";
// import { getDistanceFromLatLonInKm } from "../utils/distance";

// const Cart = () => {
//     const {
//         products,
//         currency,
//         cartItems,
//         removeFromCart,
//         getCartCount,
//         updateCartItem,
//         navigate,
//         getCartAmount,
//         axios,
//         user,
//         setCartItems,
//         deliveryDistance,
//         setDeliveryDistance,
//     } = useAppContext();

//     const [cartArray, setCartArray] = useState([]);
//     const [addresses, setAddresses] = useState([]);
//     const [showAddress, setShowAddress] = useState(false);
//     const [selectedAddress, setSelectedAddress] = useState(null);
//     const [paymentOption, setPaymentOption] = useState("COD");

//     // ✅ FIXED: unit → variant
//     const getCart = () => {
//         let tempArray = [];
//         for (const item of cartItems) {
//             const product = products.find((p) => p._id === item.productId);
//             if (product) {
//                 tempArray.push({
//                     ...product,
//                     variant: item.variant, // ✅ FIX
//                     quantity: item.quantity,
//                 });
//             }
//         }
//         setCartArray(tempArray);
//     };

//     const getUserAddress = async () => {
//         try {
//             const { data } = await axios.get("/api/address/get");
//             if (data.success) {
//                 setAddresses(data.addresses);
//                 if (data.addresses.length > 0) {
//                     setSelectedAddress(data.addresses[0]);
//                 }
//             } else {
//                 toast.error(data.message);
//             }
//         } catch (error) {
//             toast.error(error.message);
//         }
//     };

//     const getShippingFee = () => {
//         const amount = getCartAmount();
//         if (amount >= 149) return 0;
//         switch (deliveryDistance) {
//             case 1: return 10;
//             case 2: return 15;
//             case 3: return 20;
//             case 4: return 25;
//             default: return 0;
//         }
//     };

//     const placeOrder = async () => {
//         if (!selectedAddress) return toast.error("Please select an address");

//         if (deliveryDistance > 4) {
//             return toast.error("Not Deliverable at this location");
//         }

//         const shippingFee = getShippingFee();
//         const cartAmount = getCartAmount();
//         const totalAmount = cartAmount + shippingFee;

//         try {
//             if (paymentOption === "COD") {
//                 const { data } = await axios.post("/api/order/cod", {
//                     userId: user._id,
//                     items: cartArray.map((item) => ({
//                         product: item._id,
//                         variant: {
//                             label: item.variant?.label,
//                             price: item.variant?.price,
//                             offerPrice: item.variant?.offerPrice,
//                         },
//                         quantity: item.quantity,
//                     })),
//                     address: selectedAddress._id,
//                     shippingFee,
//                     amount: totalAmount,
//                 });

//                 if (data.success) {
//                     if (data.whatsappLink) {
//                         window.location.href = data.whatsappLink;
//                     }
//                     toast.success(data.message);
//                     setCartItems([]);
//                     navigate("/my-orders");
//                 } else {
//                     toast.error(data.message);
//                 }

//             } else {
//                 const { data } = await axios.post("/api/order/razorpay", {
//                     userId: user._id,
//                     items: cartArray.map((item) => ({
//                         product: item._id,
//                         variant: {
//                             label: item.variant?.label,
//                             price: item.variant?.price,
//                             offerPrice: item.variant?.offerPrice,
//                         },
//                         quantity: item.quantity,
//                     })),
//                     address: selectedAddress._id,
//                     shippingFee,
//                     amount: totalAmount.toFixed(),
//                 });

//                 if (data.success) {
//                     const options = {
//                         key: data.razorpayKey,
//                         amount: data.amount,
//                         currency: data.currency,
//                         name: "Groberyy",
//                         description: "Order Payment",
//                         order_id: data.orderId,
//                         handler: async function (response) {
//                             const verifyRes = await axios.post("/api/order/verify", {
//                                 razorpay_order_id: response.razorpay_order_id,
//                                 razorpay_payment_id: response.razorpay_payment_id,
//                                 razorpay_signature: response.razorpay_signature,
//                                 orderDbId: data.orderDbId,
//                                 userId: user._id,
//                             });

//                             if (verifyRes.data.success) {
//                                 toast.success("Payment Successful");
//                                 setCartItems([]);
//                                 navigate("/my-orders");
//                             } else {
//                                 toast.error("Payment verification failed");
//                             }
//                         },
//                         prefill: {
//                             name: user.name,
//                             email: user.email,
//                             contact: user.phone || "",
//                         },
//                         theme: { color: "#53a20e" },
//                     };

//                     const razor = new window.Razorpay(options);
//                     razor.open();
//                 }
//             }
//         } catch (error) {
//             toast.error(error.message);
//         }
//     };
//     const renderShippingFee = () => {
//     if (deliveryDistance > 4 || !Number.isFinite(deliveryDistance)) {
//         return <span className="text-red-600">Not Deliverable</span>;
//     }

//     if (getCartAmount() >= 149) {
//         return <span className="text-green-600">Free</span>;
//     }

//     return <span>{currency}{getShippingFee()}</span>;
// };
//     useEffect(() => {
//         if (products.length > 0 && cartItems) getCart();
//     }, [products, cartItems]);

//     useEffect(() => {
//         if (user) getUserAddress();
//     }, [user]);

//     useEffect(() => {
//         if (selectedAddress?.latitude && selectedAddress?.longitude) {
//             const centerLat = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LAT);
//             const centerLng = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LNG);
//             const distance = getDistanceFromLatLonInKm(
//                 centerLat,
//                 centerLng,
//                 selectedAddress.latitude,
//                 selectedAddress.longitude
//             );
//             setDeliveryDistance(Math.round(distance));
//         } else {
//             setDeliveryDistance(undefined);
//         }
//     }, [selectedAddress]);

//     return products.length > 0 && cartItems ? (
//         <div className="flex flex-col md:flex-row mt-16">

//             <div className="flex-1 max-w-4xl">
//                 <h1 className="text-3xl font-medium mb-6">
//                     Shopping Cart <span className="text-sm text-primary">{getCartCount()} Items</span>
//                 </h1>

//                 <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 pb-3">
//                     <p>Product Details</p>
//                     <p className="text-center">Subtotal</p>
//                     <p className="text-center">Action</p>
//                 </div>
//                 {cartArray.map((product, index) => (
//   <div
//     key={index}
//     className="grid grid-cols-[2fr_1fr_1fr] items-center pt-4 border-t border-gray-800"
//   >

//     {/* LEFT → Product Info */}
//     <div className="flex gap-4 items-center">

//       <img
//         src={product.image[0]}
//         className="w-20 h-20 object-cover rounded-lg"
//       />

//       <div className="space-y-1">

//         {/* Name */}
//         <p className="font-medium text-white">
//           {product.name}
//         </p>

//         {/* Variant */}
//         <p className="text-sm text-gray-400">
//           Variant: {product.variant?.label}
//         </p>

//         {/* Price per item */}
//         <p className="text-sm text-gray-400">
//           Price: {currency}{product.variant?.offerPrice}
//         </p>

//         {/* Quantity */}
//         <div className="flex items-center gap-2 mt-1">
//           <span className="text-sm text-gray-400">Qty:</span>

//           <select
//             value={product.quantity}
//             onChange={(e) =>
//               updateCartItem({
//                 productId: product._id,
//                 variant: product.variant,
//                 quantity: Number(e.target.value),
//               })
//             }
//             className="bg-gray-800 border border-gray-700 px-2 py-1 rounded"
//           >
//             {[1,2,3,4,5].map(n => (
//               <option key={n}>{n}</option>
//             ))}
//           </select>
//         </div>

//       </div>
//     </div>

//     {/* MIDDLE → Total Price */}
//     <div className="text-center">
//       <p className="font-semibold text-white">
//         {currency}{(product.variant?.offerPrice || 0) * product.quantity}
//       </p>
//     </div>

//     {/* RIGHT → Action */}
//     <div className="text-center">
//       <button
//         onClick={() => removeFromCart(product._id, product.variant)}
//         className="text-red-500 hover:text-red-400 text-lg"
//       >
//         ❌
//       </button>
//     </div>

//   </div>
// ))}
                
//             </div>

//             <div className="max-w-[360px] w-full bg-gray-800 p-5 max-md:mt-16 border border-gray-300/70">
//                 <h2 className="text-xl font-medium">Order Summary</h2>
//                 <hr className="border-gray-300 my-5" />

//                 <div className="mb-6">
//                     <p className="text-sm font-medium uppercase">📍Delivery Address</p>
//                     <div className="relative flex justify-between items-start mt-2">
//                         <p className="text-gray-500">
//                             {selectedAddress ? `${selectedAddress.street}, ${selectedAddress.city}, ${selectedAddress.state}, ${selectedAddress.country}` : "No address found"}
//                         </p>
//                         <button onClick={() => setShowAddress(!showAddress)} className="text-primary hover:underline cursor-pointer">
//                             Change
//                         </button>
//                         {showAddress && (
//                             <div className="absolute top-12 py-1 bg-white border border-gray-300 text-sm w-full z-10 max-h-48 overflow-y-auto rounded shadow">
//                                 {addresses.map((address, index) => (
//                                     <p
//                                         key={index}
//                                         onClick={() => {
//                                             setSelectedAddress(address);
//                                             setShowAddress(false);
//                                         }}
//                                         className="text-gray-500 p-2 hover:bg-gray-100 cursor-pointer"
//                                     >
//                                         {address.street}, {address.city}, {address.state}, {address.country}
//                                     </p>
//                                 ))}
//                                 <p
//                                     onClick={() => navigate("/add-address")}
//                                     className="text-primary text-center cursor-pointer p-2 hover:bg-primary/10"
//                                 >
//                                     Add address
//                                 </p>
//                             </div>

//                         )}
//                     </div>

//                     <p className="text-sm font-medium uppercase mt-6">💳Payment Method</p>
//                     <select onChange={e => setPaymentOption(e.target.value)} className="w-full border border-gray-300 bg-gray-900 px-3 py-2 mt-2 outline-none">
//                         <option value="COD">Cash On Delivery</option>
//                         <option value="Online">Online Payment</option>
//                     </select>
//                 </div>

//                 <hr className="border-gray-300" />
//                 <div className="text-gray-500 mt-4 space-y-2">
//                     <p className="flex justify-between">
//                         <span>💰Price</span><span>{currency}{getCartAmount()}</span>
//                     </p>
//                     <p className="flex justify-between">
//                         <span>🏍️Delivery Charge</span>
                        
//                         <span>
//                             {/* {
//                         getCartAmount() >= 149 ? (
//                             <span className="text-green-600">Free</span>
//                         ) : deliveryDistance >= 1 && deliveryDistance <= 4 ? (
//                             `₹${getShippingFee()}`
//                         ) : (
//                             <span className="text-red-600">Not Deliverable</span>
//                         )} */}

//                             {renderShippingFee()}
//                         </span>
//                     </p>
//                     {getCartAmount() >= 149 && deliveryDistance <= 4 && (
//                         <p className="text-sm text-green-700 mt-1">🎉 Hurrah! You are eligible for free delivery</p>
//                     )}

//                     <p className="flex justify-between">
//                         {/* <span>🧾Tax (2%)</span><span>{currency}{(getCartAmount() * 0.02).toFixed(2)}</span> */}
//                         <span>🧾Tax (2%)</span><span>No Tax</span>
//                     </p>
//                     {/* <p className="flex justify-between text-lg font-medium mt-3">
//                         <span>🛒Total Amount:</span>
//                         <span>
//                             {currency}{(getCartAmount() * 1.02).toFixed(2)}
//                         </span>
//                     </p> */}
//                     <p className="flex justify-between text-lg font-medium mt-3">
//                         <span>🛒Total Amount:</span>
//                         <span>
//                             {/* {currency}{(
//                                 getCartAmount() +
//                                 (getCartAmount() >= 149
//                                     ? 0
//                                     : deliveryDistance === 1
//                                         ? 10
//                                         : deliveryDistance === 2
//                                             ? 15
//                                             : deliveryDistance === 3
//                                                 ? 20
//                                                 : deliveryDistance === 4
//                                                     ? 25
//                                                     : 0)
//                             ).toFixed(2)} */}
//                             {(getCartAmount() + getShippingFee()).toFixed(2)}
//                         </span>
//                     </p>
//                 </div>

//                 <button
//                     onClick={placeOrder}
//                     disabled={deliveryDistance > 4 || deliveryDistance === undefined}
//                     className={`w-full py-3 mt-6 cursor-pointer bg-primary text-white font-medium hover:bg-primary-dull transition ${deliveryDistance > 4 || deliveryDistance === undefined ? 'opacity-60 cursor-not-allowed' : ''}`}
//                 >
//                     {paymentOption === "COD" ? "Place Order" : "Proceed to Checkout"}
//                 </button>
//             </div>
//         </div>
//     ) : null;
// };

// export default Cart;



// import { useEffect, useState } from "react";
// import { useAppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";
// import toast from "react-hot-toast";
// import { getDistanceFromLatLonInKm } from "../utils/distance";

// const Cart = () => {
//     const {
//         products,
//         currency,
//         cartItems,
//         removeFromCart,
//         getCartCount,
//         updateCartItem,
//         navigate,
//         getCartAmount,
//         axios,
//         user,
//         setCartItems,
//         deliveryDistance,
//         setDeliveryDistance,
//     } = useAppContext();

//     const [cartArray, setCartArray] = useState([]);
//     const [addresses, setAddresses] = useState([]);
//     const [showAddress, setShowAddress] = useState(false);
//     const [selectedAddress, setSelectedAddress] = useState(null);
//     const [paymentOption, setPaymentOption] = useState("COD");

//     // ✅ FIXED: unit → variant
//     const getCart = () => {
//         let tempArray = [];
//         for (const item of cartItems) {
//             const product = products.find((p) => p._id === item.productId);
//             if (product) {
//                 tempArray.push({
//                     ...product,
//                     variant: item.variant, // ✅ changed
//                     quantity: item.quantity,
//                 });
//             }
//         }
//         setCartArray(tempArray);
//     };

//     const getUserAddress = async () => {
//         try {
//             const { data } = await axios.get("/api/address/get");
//             if (data.success) {
//                 setAddresses(data.addresses);
//                 if (data.addresses.length > 0) {
//                     setSelectedAddress(data.addresses[0]);
//                 }
//             } else {
//                 toast.error(data.message);
//             }
//         } catch (error) {
//             toast.error(error.message);
//         }
//     };

//     const getShippingFee = () => {
//         const amount = getCartAmount();
//         if (amount >= 149) return 0;
//         switch (deliveryDistance) {
//             case 1: return 10;
//             case 2: return 15;
//             case 3: return 20;
//             case 4: return 25;
//             default: return 0;
//         }
//     };

//     const placeOrder = async () => {
//         if (!selectedAddress) return toast.error("Please select an address");

//         if (deliveryDistance > 4) {
//             return toast.error("Not Deliverable at this location");
//         }

//         const shippingFee = getShippingFee();
//         const cartAmount = getCartAmount();
//         const totalAmount = cartAmount + shippingFee;

//         try {
//             if (paymentOption === "COD") {
//                 const { data } = await axios.post("/api/order/cod", {
//                     userId: user._id,
//                     items: cartArray
//                         .filter(
//                             (item) =>
//                                 item.variant &&
//                                 typeof item.variant.offerPrice === "number" &&
//                                 typeof item.quantity === "number"
//                         )
//                         .map((item) => ({
//                             product: item._id,
//                             variant: {
//                                 label: item.variant.label,
//                                 price: item.variant.price,
//                                 offerPrice: item.variant.offerPrice,
//                             },
//                             quantity: item.quantity,
//                         })),
//                     address: selectedAddress._id,
//                     shippingFee,
//                     amount: totalAmount,
//                 });

//                 if (data.success) {
//                     if (data.whatsappLink) {
//                         window.location.href = data.whatsappLink;
//                     }
//                     toast.success(data.message);
//                     setCartItems([]);
//                     navigate("/my-orders");
//                 } else {
//                     toast.error(data.message);
//                 }

//             } else {
//                 const { data } = await axios.post("/api/order/razorpay", {
//                     userId: user._id,
//                     items: cartArray
//                         .filter(
//                             (item) =>
//                                 item.variant &&
//                                 typeof item.variant.offerPrice === "number"
//                         )
//                         .map((item) => ({
//                             product: item._id,
//                             variant: {
//                                 label: item.variant.label,
//                                 price: item.variant.price,
//                                 offerPrice: item.variant.offerPrice,
//                             },
//                             quantity: item.quantity,
//                         })),
//                     address: selectedAddress._id,
//                     shippingFee,
//                     amount: totalAmount.toFixed(),
//                 });

//                 if (data.success) {
//                     const options = {
//                         key: data.razorpayKey,
//                         amount: data.amount,
//                         currency: data.currency,
//                         name: "Groberyy",
//                         description: "Order Payment",
//                         order_id: data.orderId,
//                         handler: async function (response) {
//                             const verifyRes = await axios.post("/api/order/verify", {
//                                 razorpay_order_id: response.razorpay_order_id,
//                                 razorpay_payment_id: response.razorpay_payment_id,
//                                 razorpay_signature: response.razorpay_signature,
//                                 orderDbId: data.orderDbId,
//                                 userId: user._id,
//                             });

//                             if (verifyRes.data.success) {
//                                 toast.success("Payment Successful");
//                                 setCartItems([]);
//                                 navigate("/my-orders");
//                             } else {
//                                 toast.error("Payment verification failed");
//                             }
//                         },
//                         prefill: {
//                             name: user.name,
//                             email: user.email,
//                             contact: user.phone || "",
//                         },
//                         theme: { color: "#53a20e" },
//                     };

//                     const razor = new window.Razorpay(options);
//                     razor.open();
//                 }
//             }
//         } catch (error) {
//             toast.error(error.message);
//         }
//     };

//     const renderShippingFee = () => {
//         if (deliveryDistance > 4 || !Number.isFinite(deliveryDistance)) {
//             return <span className="text-red-600">Not Deliverable</span>;
//         }
//         if (getCartAmount() >= 149) {
//             return <span className="text-green-600">Free</span>;
//         }
//         return <span>{`₹${getShippingFee()}`}</span>;
//     };

//     useEffect(() => {
//         if (products.length > 0 && cartItems) getCart();
//     }, [products, cartItems]);

//     useEffect(() => {
//         if (user) getUserAddress();
//     }, [user]);

//     useEffect(() => {
//         if (selectedAddress?.latitude && selectedAddress?.longitude) {
//             const centerLat = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LAT);
//             const centerLng = parseFloat(import.meta.env.VITE_SERVICE_CENTER_LNG);
//             const distance = getDistanceFromLatLonInKm(
//                 centerLat,
//                 centerLng,
//                 selectedAddress.latitude,
//                 selectedAddress.longitude
//             );
//             setDeliveryDistance(Math.round(distance));
//         } else {
//             setDeliveryDistance(undefined);
//         }
//     }, [selectedAddress]);

//     return products.length > 0 && cartItems ? (
//         <div className="flex flex-col md:flex-row mt-16">
//             <div className="flex-1 max-w-4xl">
//                 <h1 className="text-3xl font-medium mb-6">
//                     Shopping Cart <span className="text-sm text-primary">{getCartCount()} Items</span>
//                 </h1>

//                 <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-base font-medium pb-3">
//                     <p className="text-left">Product Details</p>
//                     <p className="text-center">Subtotal</p>
//                     <p className="text-center">Action</p>
//                 </div>

//                 {cartArray.map((product, index) => (
//                     <div key={index} className="grid grid-cols-[2fr_1fr_1fr] items-center pt-3">

//                         <div className="flex items-center gap-3">
//                             <img className="w-20 h-20 object-cover" src={product.image[0]} />

//                             <div>
//                                 <p>{product.name}</p>

//                                 {/* ✅ FIXED */}
//                                 <p>{product.variant?.label}</p>

//                                 <select
//                                     value={product.quantity}
//                                     onChange={(e) =>
//                                         updateCartItem({
//                                             productId: product._id,
//                                             variant: product.variant, // ✅
//                                             quantity: Number(e.target.value),
//                                         })
//                                     }
//                                 >
//                                     {[1,2,3,4,5].map(n => (
//                                         <option key={n}>{n}</option>
//                                     ))}
//                                 </select>
//                             </div>
//                         </div>

//                         {/* ✅ FIXED */}
//                         <p className="text-center">
//                             {currency}{product.variant?.offerPrice * product.quantity}
//                         </p>

//                         {/* ✅ FIXED */}
//                         <button onClick={() => removeFromCart(product._id, product.variant)}>
//                             ❌
//                         </button>

//                     </div>
//                 ))}

//             </div>

//             {/* ❗ Order summary untouched */}
//             {/* (your original code remains exactly same here) */}

//         </div>
//     ) : null;
// };

// export default Cart;




// import { useEffect, useState } from "react";
// import { useAppContext } from "../context/AppContext";
// import { assets } from "../assets/assets";
// import toast from "react-hot-toast";
// import { getDistanceFromLatLonInKm } from "../utils/distance";

// const Cart = () => {
//   const {
//     products,
//     currency,
//     cartItems,
//     removeFromCart,
//     getCartCount,
//     updateCartItem,
//     navigate,
//     getCartAmount,
//     axios,
//     user,
//     setCartItems,
//     deliveryDistance,
//     setDeliveryDistance,
//   } = useAppContext();

//   const [cartArray, setCartArray] = useState([]);
//   const [addresses, setAddresses] = useState([]);
//   const [showAddress, setShowAddress] = useState(false);
//   const [selectedAddress, setSelectedAddress] = useState(null);
//   const [paymentOption, setPaymentOption] = useState("COD");

//   // Build cart
//   const getCart = () => {
//     let temp = [];
//     for (const item of cartItems) {
//       const product = products.find((p) => p._id === item.productId);
//       if (product) {
//         temp.push({
//           ...product,
//           unit: item.unit,
//           quantity: item.quantity,
//         });
//       }
//     }
//     setCartArray(temp);
//   };

//   const getUserAddress = async () => {
//     try {
//       const { data } = await axios.get("/api/address/get");
//       if (data.success) {
//         setAddresses(data.addresses);
//         setSelectedAddress(data.addresses[0]);
//       }
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   const getShippingFee = () => {
//     if (getCartAmount() >= 149) return 0;
//     if (deliveryDistance === 1) return 10;
//     if (deliveryDistance === 2) return 15;
//     if (deliveryDistance === 3) return 20;
//     if (deliveryDistance === 4) return 25;
//     return 0;
//   };

//   const placeOrder = async () => {
//     if (!selectedAddress) return toast.error("Select address first");

//     try {
//       const { data } = await axios.post("/api/order/cod", {
//         userId: user._id,
//         items: cartArray.map((item) => ({
//           product: item._id,
//           unit: item.unit,
//           quantity: item.quantity,
//         })),
//         address: selectedAddress._id,
//       });

//       if (data.success) {
//         toast.success("Order placed!");
//         setCartItems([]);
//         navigate("/my-orders");
//       }
//     } catch (err) {
//       toast.error("Order failed");
//     }
//   };

//   useEffect(() => {
//     if (products.length && cartItems) getCart();
//   }, [products, cartItems]);

//   useEffect(() => {
//     if (user) getUserAddress();
//   }, [user]);

//   return (
//     <div className="min-h-screen bg-gray-950 text-gray-200 px-4 md:px-12 py-10">

//       {/* Title */}
//       <h1 className="text-3xl font-semibold mb-8 text-white">
//         Your Cart ({getCartCount()})
//       </h1>

//       <div className="flex flex-col lg:flex-row gap-10">

//         {/* LEFT - ITEMS */}
//         <div className="flex-1 space-y-5">

//           {cartArray.map((item, index) => (
//             <div
//               key={index}
//               className="flex items-center justify-between bg-gray-900 border border-gray-800 rounded-xl p-4 hover:shadow-lg transition"
//             >

//               {/* Product */}
//               <div className="flex items-center gap-4">
//                 <img
//                   src={item.image[0]}
//                   className="w-20 h-20 object-cover rounded-lg"
//                   alt=""
//                 />

//                 <div>
//                   <h3 className="text-white font-medium">{item.name}</h3>
//                   <p className="text-gray-400 text-sm">{item.unit?.label}</p>

//                   <div className="flex items-center gap-2 mt-2">
//                     <select
//                       value={item.quantity}
//                       onChange={(e) =>
//                         updateCartItem({
//                           productId: item._id,
//                           unit: item.unit,
//                           quantity: Number(e.target.value),
//                         })
//                       }
//                       className="bg-gray-800 border border-gray-700 px-2 py-1 rounded text-sm"
//                     >
//                       {Array.from({ length: 10 }, (_, i) => (
//                         <option key={i}>{i + 1}</option>
//                       ))}
//                     </select>

//                     <button
//                       onClick={() => removeFromCart(item._id, item.unit)}
//                       className="text-red-400 text-sm hover:text-red-500"
//                     >
//                       Remove
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Price */}
//               <p className="text-lg font-semibold text-white">
//                 {currency}
//                 {item.unit?.sellingPrice * item.quantity}
//               </p>
//             </div>
//           ))}

//           {/* Continue */}
//           <button
//             onClick={() => navigate("/menu")}
//             className="text-green-500 hover:text-green-400 mt-4"
//           >
//             ← Add more items
//           </button>
//         </div>

//         {/* RIGHT - SUMMARY */}
//         <div className="w-full lg:w-[350px] bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">

//           <h2 className="text-xl font-semibold mb-4 text-white">
//             Order Summary
//           </h2>

//           {/* Address */}
//           <div className="mb-4">
//             <p className="text-sm text-gray-400 mb-1">Delivery Address</p>

//             <div className="text-sm text-gray-300">
//               {selectedAddress
//                 ? `${selectedAddress.street}, ${selectedAddress.city}`
//                 : "No address"}
//             </div>
//           </div>

//           {/* Payment */}
//           <select
//             onChange={(e) => setPaymentOption(e.target.value)}
//             className="w-full bg-gray-800 border border-gray-700 p-2 rounded mb-4"
//           >
//             <option value="COD">Cash on Delivery</option>
//             <option value="Online">Online Payment</option>
//           </select>

//           {/* Pricing */}
//           <div className="space-y-2 text-gray-400 text-sm">
//             <div className="flex justify-between">
//               <span>Subtotal</span>
//               <span>{currency}{getCartAmount()}</span>
//             </div>

//             <div className="flex justify-between">
//               <span>Delivery</span>
//               <span className="text-green-500">
//                 {getCartAmount() >= 149 ? "Free" : `₹${getShippingFee()}`}
//               </span>
//             </div>
//           </div>

//           {/* Total */}
//           <div className="flex justify-between text-white font-semibold text-lg mt-4 border-t border-gray-800 pt-4">
//             <span>Total</span>
//             <span>
//               {currency}{getCartAmount() + getShippingFee()}
//             </span>
//           </div>

//           {/* Button */}
//           <button
//             onClick={placeOrder}
//             className="w-full mt-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-medium transition"
//           >
//             Place Order
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Cart;
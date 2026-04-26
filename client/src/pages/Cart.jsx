import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";
import ProductCard from "../components/ProductCard";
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
      // const { data } = await axios.get("/api/address/get");
      const { data } = await axios.get("/address/get");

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
      "/order/cod",
    // const { data } = await axios.post(
    //   "/api/order/cod",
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
  useEffect(() => {
  window.scrollTo({ top: 0, behavior: "smooth" });
}, []);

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

        {/* <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 pb-3"> */}
        <div className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1fr] gap-4 items-center pt-3">
          <p>Product Details</p>
          <p className="text-center md:block hidden">Subtotal</p>
          <p className="text-center md:block hidden">Action</p>
        </div>

        {cartArray.map((product, index) => (
          <div key={index} className="grid grid-cols-[2fr_1fr_1fr] items-center pt-3">

            <div className="flex gap-4 items-center">
              <img src={product.image[0]} className="w-20 h-20 rounded md:block hidden" />

              <div>
                <p>{product.name}</p>

                <p className="text-sm text-gray-400">
                  Weight: {product.variant?.label || "N/A"}
                </p>

                {/* <div className="flex items-center gap-2">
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
                </div> */}
                <div className="flex items-center gap-2">
                  <span>Qty:</span>

                  <div className="flex items-center bg-gray-900 border border-gray-700 rounded-lg px-2 py-1">

                    {/* ➖ Decrement */}
                    <button
                      onClick={() =>
                        updateCartItem({
                          productId: product._id,
                          variant: product.variant,
                          quantity: product.quantity - 1,
                        })
                      }
                      disabled={product.quantity <= 1}
                      className="w-6 h-6 flex items-center justify-center text-white disabled:opacity-40"
                    >
                      −
                    </button>

                    {/* 🔢 Quantity */}
                    <span className="text-sm font-semibold text-white w-6 text-center">
                      {product.quantity}
                    </span>

                    {/* ➕ Increment */}
                    <button
                      onClick={() =>
                        updateCartItem({
                          productId: product._id,
                          variant: product.variant,
                          quantity: product.quantity + 1,
                        })
                      }
                      className="w-6 h-6 flex items-center justify-center text-white"
                    >
                      +
                    </button>

                  </div>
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

        {/* <div className="mt-10 block lg:hidden">
  <h2 className="text-lg font-semibold mb-4 text-white">
    You may also like
  </h2>

  <div className="flex gap-4 overflow-x-auto scroll-smooth pb-3">

    {products
      .filter((item) => 
        !cartArray.some((p) => p._id === item._id)
      )
      .slice(0, 10)
      .map((item) => (
        <div
          key={item._id}
          className="
            shrink-0
            min-w-[200px]
            sm:min-w-[220px]
            md:min-w-[240px]
            lg:min-w-[260px]
          "
        >
          <ProductCard product={item} />
        </div>
      ))}

  </div>
</div> */}
<div className="mt-10 block lg:hidden">
  <h2 className="text-lg font-semibold mb-4 text-white">
    You may also like
  </h2>

  <div className="flex gap-4 overflow-x-auto scroll-smooth pb-3">
    {products
      .filter((item) => !cartArray.some((p) => p._id === item._id))
      .slice(0, 20)
      .map((item) => (
        <div
          key={item._id}
          className="shrink-0 w-[200px] sm:w-[220px] md:w-[240px]"
        >
          <ProductCard product={item} />
        </div>
      ))}
  </div>
</div>
      </div>

      {/* 🔥 Swiggy Style Horizontal Slider */}

      {/* RIGHT (ORDER SUMMARY SAME) */}
      <div className="max-w-[360px] w-full lg:ml-10 bg-gray-800 p-5 max-md:mt-16 border border-gray-300/70">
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

import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { demoProducts } from "../data/demoProducts"; // ✅ demo data

axios.defaults.withCredentials = true;
// axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;
console.log("ENV:", import.meta.env.VITE_BACKEND_URL);
export const AppContext = createContext();
// axios.defaults.baseURL = "http://localhost:4000";
export const AppContextProvider = ({ children }) => {
  const currency = "₹";
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);

  // ✅ FORCE DEMO DATA
  // const [products, setProducts] = useState(demoProducts);

  const [cartItems, setCartItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [deliveryDistance, setDeliveryDistance] = useState(0);
  const [postLoginRedirect, setPostLoginRedirect] = useState(null);

  // ✅ Fetch Seller (optional)
  const fetchSeller = async () => {
    try {
      const { data } = await axios.get("/api/seller/is-auth");
      setIsSeller(data.success);
    } catch {
      setIsSeller(false);
    }
  };

  // ✅ Fetch User (optional)
  console.log(axios.defaults.baseURL);
  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/user/is-auth");
      if (data.success) {
        setUser(data.user);
        setCartItems(Array.isArray(data.user.cartItems) ? data.user.cartItems : []);
      }
    } catch {
      setUser(null);
      setCartItems([]);
    }
  };

  // ❌ DISABLED PRODUCT API (we are using demo only)
  // const fetchProducts = () => {
  //   setProducts(demoProducts);
  // };
  const [products, setProducts] = useState([]);

const fetchProducts = async () => {
  try {
    const { data } = await axios.get("/api/product/list");

    if (data.success) {
      setProducts(data.products);
    }
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchUser();
  fetchSeller();
  fetchProducts();
}, []);

  // ✅ Add to Cart (restaurant logic)
  // const addToCart = (productId) => {
  //   setCartItems((prev) => {
  //     const existing = prev.find(item => item.productId === productId);

  //     if (existing) {
  //       return prev.map(item =>
  //         item.productId === productId
  //           ? { ...item, quantity: item.quantity + 1 }
  //           : item
  //       );
  //     } else {
  //       return [...prev, { productId, quantity: 1 }];
  //     }
  //   });

  //   toast.success("Added to Cart");
  // };

//   const addToCart = (productId, variant, qty = 1) => {
//   if (!variant) {
//     toast.error("Select variant");
//     return;
//   }

//   setCartItems((prev) => {
//     const existing = prev.find(
//       item =>
//         item.productId === productId &&
//         item.variant?.label === variant.label
//     );

//     if (existing) {
//       return prev.map(item =>
//         item.productId === productId &&
//         item.variant?.label === variant.label
//           ? { ...item, quantity: item.quantity + qty }
//           : item
//       );
//     } else {
//       return [...prev, { productId, variant, quantity: qty }];
//     }
//   });
// };
const addToCart = (productId, variant, qty = 1) => {
  if (!variant) {
    toast.error("Please select a variant");
    return;
  }

  setCartItems((prev) => {
    const existing = prev.find(
      (item) =>
        item.productId === productId &&
        item.variant?.label === variant.label
    );

    if (existing) {
      return prev.map((item) =>
        item.productId === productId &&
        item.variant?.label === variant.label
          ? { ...item, quantity: item.quantity + qty }
          : item
      );
    }

    return [
      ...prev,
      {
        productId,
        variant, // ✅ THIS WAS MISSING
        quantity: qty,
      },
    ];
  });

  toast.success("Added to Cart");
};

  // ✅ Update quantity
  const updateCartItem = ({ productId, quantity }) => {
    setCartItems(prev =>
      prev.map(item =>
        item.productId === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  // ✅ Remove item
  const removeFromCart = (productId) => {
    setCartItems(prev =>
      prev.filter(item => item.productId !== productId)
    );
    toast.success("Removed from Cart");
  };

  // ✅ Cart count
  const getCartCount = () => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  };

  // ✅ Cart amount (fixed pricing)
  // const getCartAmount = () => {
  //   let total = 0;

  //   for (const item of cartItems) {
  //     const product = products.find(p => p._id === item.productId);

  //     if (product) {
  //       total += product.offerPrice * item.quantity;
  //     }
  //   }

  //   return total;
  // };

//   const getCartAmount = () => {
//   let total = 0;

//   for (const item of cartItems) {
//     const product = products.find(p => p._id === item.productId);

//     if (product) {
//       const selectedVariant =
//         typeof item.variant === "string"
//           ? product.variants.find(v => v.label === item.variant)
//           : item.variant;

//       total += (selectedVariant?.offerPrice || 0) * item.quantity;
//     }
//   }

//   return total;
// };
const getCartAmount = () => {
  let total = 0;

  for (const item of cartItems) {
    const product = products.find(p => p._id === item.productId);

    if (product) {
      const selectedVariant =
        typeof item.variant === "string"
          ? product.variants.find(v => v.label === item.variant)
          : item.variant;

      total += (selectedVariant?.offerPrice || 0) * item.quantity;
    }
  }

  return total;
};

  // 🔁 Initial Load (NO PRODUCT API)
  useEffect(() => {
    fetchUser();
    fetchSeller();
    setProducts(demoProducts); // 🔥 always demo
  }, []);

  // 🔁 Sync cart (optional)
  useEffect(() => {
    const updateCart = async () => {
      try {
        await axios.post("/api/cart/update", { cartItems });
      } catch (err) {
        console.log("Cart sync skipped");
      }
    };

    if (user) {
      updateCart();
    }
  }, [cartItems]);

  return (
    <AppContext.Provider
      value={{
        navigate,
        user,
        setUser,
        isSeller,
        setIsSeller,
        showUserLogin,
        setShowUserLogin,
        products,
        currency,
        addToCart,
        updateCartItem,
        removeFromCart,
        cartItems,
        searchQuery,
        setSearchQuery,
        getCartAmount,
        getCartCount,
        axios,
        fetchProducts,
        setCartItems,
        deliveryDistance,
        setDeliveryDistance,
        postLoginRedirect,
        setPostLoginRedirect,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
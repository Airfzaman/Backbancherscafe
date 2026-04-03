// import React, { useEffect, useState } from 'react'
// import { useAppContext } from '../../context/AppContext'
// import toast from 'react-hot-toast';

// const SellerLogin = () => {
//     const {isSeller, setIsSeller, navigate, axios} = useAppContext()
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");

//     const onSubmitHandler = async (event)=>{
//         try {
//             event.preventDefault();
//             const {data} = await axios.post('/api/seller/login', {email, password})
//             if(data.success){
//                 setIsSeller(true)
//                 navigate('/seller')
//             }else{
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
        
//     }

//     useEffect(()=>{
//         if(isSeller){
//             navigate("/seller")
//         }
//     },[isSeller])

//   return !isSeller && (
//     <form onSubmit={onSubmitHandler} className='min-h-screen flex items-center text-sm text-gray-600'>

//         <div className='flex flex-col gap-5 m-auto items-start p-8 py-12 min-w-80 sm:min-w-88 rounded-lg shadow-xl border border-gray-200'>
//             <p className='text-2xl font-medium m-auto'><span className="text-primary">Seller</span> Login</p>
//             <div className="w-full ">
//                 <p>Email</p>
//                 <input onChange={(e)=>setEmail(e.target.value)} value={email}
//                  type="email" placeholder="enter you email" 
//                 className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" required/>
//             </div>
//             <div className="w-full ">
//                 <p>Password</p>
//                 <input onChange={(e)=>setPassword(e.target.value)} value={password}
//                  type="password" placeholder="enter your password"
//                 className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary" required/>
//             </div>
//             <button className="bg-primary text-white w-full py-2 rounded-md cursor-pointer">Login</button>
//         </div>

//     </form>
//   )
// }

// export default SellerLogin

import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const SellerLogin = () => {
  const { isSeller, setIsSeller, navigate, axios } = useAppContext();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return toast.error("Please fill all fields");
    }

    try {
      setLoading(true);

      const { data } = await axios.post('/api/seller/login', {
        email,
        password
      });

      if (data.success) {
        toast.success("Login successful 🎉");
        setIsSeller(true);
        navigate('/admin');
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSeller) {
      navigate("/seller");
    }
  }, [isSeller]);

  return !isSeller && (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 px-4">

      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-md bg-gray-900/60 backdrop-blur-md border border-gray-800 rounded-xl p-8 shadow-2xl space-y-6"
      >

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-white">
            Seller Login
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Access your dashboard
          </p>
        </div>

        {/* Email */}
        <div>
          <label className="text-sm text-gray-400">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white outline-none focus:border-gray-500"
          />
        </div>

        {/* Password */}
        <div>
          <label className="text-sm text-gray-400">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white outline-none focus:border-gray-500"
          />
        </div>

        {/* Button */}
        <button
          disabled={loading}
          className="w-full py-3 rounded-lg bg-white text-black font-medium hover:bg-gray-200 transition"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>
    </div>
  );
};

export default SellerLogin;
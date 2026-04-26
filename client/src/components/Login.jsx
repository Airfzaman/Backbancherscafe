import React from 'react'
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const Login = () => {

  const {
    setShowUserLogin,
    setUser,
    postLoginRedirect,
    setPostLoginRedirect,
    axios,
    navigate,
  } = useAppContext();

  const [state, setState] = React.useState("login");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();

      if (state === "forgot") {
        // const { data } = await axios.post(`/api/user/forgot-password`, { email });
        const { data } = await axios.post(`/user/forgot-password`, { email });
        if (data.success) {
          toast.success(data.message);
          setState("login");
        } else {
          toast.error(data.message);
        }
        return;
      }

      // const { data } = await axios.post(`/api/user/${state}`, {
      //   name,
      //   email,
      //   password
      // });
      const { data } = await axios.post(
  `/user/${state}`,
  //     const { data } = await axios.post(
  // `/api/user/${state}`,
  {
    name,
    email,
    password
  },
  {
    withCredentials: true // 🔥 THIS IS THE MISSING PIECE
  }
);

      if (data.success) {
        setUser(data.user);
        setShowUserLogin(false);

        if (postLoginRedirect) {
          navigate(postLoginRedirect);
          setPostLoginRedirect(null);
        } else {
          navigate('/');
        }
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div 
      onClick={() => setShowUserLogin(false)} 
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm'
    >

      <form 
        onSubmit={onSubmitHandler} 
        onClick={(e) => e.stopPropagation()} 
        className="flex flex-col gap-5 w-80 sm:w-[360px] p-8 rounded-2xl bg-gray-900 border border-gray-800 shadow-2xl text-gray-200"
      >

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-white">
          {state === "login"
            ? "Welcome Back 👋"
            : state === "register"
              ? "Create Account"
              : "Reset Password"}
        </h2>

        {/* Name */}
        {state === "register" && (
          <div>
            <label className="text-sm text-gray-400">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 outline-none focus:border-gray-500"
              type="text"
              required
            />
          </div>
        )}

        {/* Email */}
        <div>
          <label className="text-sm text-gray-400">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 outline-none focus:border-gray-500"
            type="email"
            required
          />
        </div>

        {/* Password */}
        {state !== "forgot" && (
          <div>
            <label className="text-sm text-gray-400">Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 outline-none focus:border-gray-500"
              type="password"
              required
            />

            {state === "login" && (
              <div className="text-right mt-1">
                <button
                  type="button"
                  onClick={() => setState("forgot")}
                  className="text-xs text-gray-400 hover:text-white"
                >
                  Forgot Password?
                </button>
              </div>
            )}
          </div>
        )}

        {/* Toggle Links */}
        <p className="text-sm text-gray-400 text-center">
          {state === "register" ? (
            <>
              Already have an account?{" "}
              <span onClick={() => setState("login")} className="text-white cursor-pointer hover:underline">
                Login
              </span>
            </>
          ) : state === "login" ? (
            <>
              New here?{" "}
              <span onClick={() => setState("register")} className="text-white cursor-pointer hover:underline">
                Create account
              </span>
            </>
          ) : (
            <>
              Remembered password?{" "}
              <span onClick={() => setState("login")} className="text-white cursor-pointer hover:underline">
                Back to login
              </span>
            </>
          )}
        </p>

        {/* Button */}
        <button className="w-full py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-white font-medium transition">
          {state === "register"
            ? "Create Account"
            : state === "forgot"
              ? "Send Reset Link"
              : "Login"}
        </button>

      </form>
    </div>
  )
}

export default Login;


// import React from "react";
// import { useAppContext } from "../context/AppContext";
// import toast from "react-hot-toast";

// const Login = () => {
//   const {
//     setShowUserLogin,
//     setUser,
//     postLoginRedirect,
//     setPostLoginRedirect,
//     axios,
//     navigate,
//   } = useAppContext();

//   const [state, setState] = React.useState("login");
//   const [name, setName] = React.useState("");
//   const [email, setEmail] = React.useState("");
//   const [password, setPassword] = React.useState("");

//   const onSubmitHandler = async (event) => {
//     try {
//       event.preventDefault();

//       // ================= FORGOT PASSWORD =================
//       if (state === "forgot") {
//         const { data } = await axios.post(
//           `/user/forgot-password`,
//           { email },
//           { withCredentials: true }
//         );

//         if (data.success) {
//           toast.success(data.message);
//           setState("login");
//         } else {
//           toast.error(data.message);
//         }
//         return;
//       }

//       // ================= LOGIN / REGISTER =================
//       const { data } = await axios.post(
//         `/user/${state}`,
//         { name, email, password },
//         { withCredentials: true }
//       );

//       if (!data.success) {
//         toast.error(data.message);
//         return;
//       }

//       // ================= 🔥 CRITICAL FIX =================
//       // Fetch fresh user after login (fixes auth + cache issue)
//       const res = await axios.get(`/user/is-auth`, {
//         withCredentials: true,
//         headers: {
//           "Cache-Control": "no-cache", // avoid 304
//         },
//       });

//       if (res.data.success) {
//         setUser(res.data.user);
//       } else {
//         toast.error("Failed to fetch user");
//       }

//       // ================= UI UPDATES =================
//       setShowUserLogin(false);

//       if (postLoginRedirect) {
//         navigate(postLoginRedirect);
//         setPostLoginRedirect(null);
//       } else {
//         navigate("/");
//       }

//       toast.success(
//         state === "login"
//           ? "Login Successful ✅"
//           : "Account Created 🎉"
//       );

//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   return (
//     <div
//       onClick={() => setShowUserLogin(false)}
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
//     >
//       <form
//         onSubmit={onSubmitHandler}
//         onClick={(e) => e.stopPropagation()}
//         className="flex flex-col gap-5 w-80 sm:w-[360px] p-8 rounded-2xl bg-gray-900 border border-gray-800 shadow-2xl text-gray-200"
//       >
//         {/* Title */}
//         <h2 className="text-2xl font-semibold text-center text-white">
//           {state === "login"
//             ? "Welcome Back 👋"
//             : state === "register"
//             ? "Create Account"
//             : "Reset Password"}
//         </h2>

//         {/* Name */}
//         {state === "register" && (
//           <div>
//             <label className="text-sm text-gray-400">Name</label>
//             <input
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Enter your name"
//               className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 outline-none"
//               type="text"
//               required
//             />
//           </div>
//         )}

//         {/* Email */}
//         <div>
//           <label className="text-sm text-gray-400">Email</label>
//           <input
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 outline-none"
//             type="email"
//             required
//           />
//         </div>

//         {/* Password */}
//         {state !== "forgot" && (
//           <div>
//             <label className="text-sm text-gray-400">Password</label>
//             <input
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter password"
//               className="w-full mt-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-gray-200 outline-none"
//               type="password"
//               required
//             />

//             {state === "login" && (
//               <div className="text-right mt-1">
//                 <button
//                   type="button"
//                   onClick={() => setState("forgot")}
//                   className="text-xs text-gray-400 hover:text-white"
//                 >
//                   Forgot Password?
//                 </button>
//               </div>
//             )}
//           </div>
//         )}

//         {/* Toggle */}
//         <p className="text-sm text-gray-400 text-center">
//           {state === "register" ? (
//             <>
//               Already have an account?{" "}
//               <span
//                 onClick={() => setState("login")}
//                 className="text-white cursor-pointer"
//               >
//                 Login
//               </span>
//             </>
//           ) : state === "login" ? (
//             <>
//               New here?{" "}
//               <span
//                 onClick={() => setState("register")}
//                 className="text-white cursor-pointer"
//               >
//                 Create account
//               </span>
//             </>
//           ) : (
//             <>
//               Remembered password?{" "}
//               <span
//                 onClick={() => setState("login")}
//                 className="text-white cursor-pointer"
//               >
//                 Back to login
//               </span>
//             </>
//           )}
//         </p>

//         {/* Button */}
//         <button className="w-full py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-white font-medium">
//           {state === "register"
//             ? "Create Account"
//             : state === "forgot"
//             ? "Send Reset Link"
//             : "Login"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Login;

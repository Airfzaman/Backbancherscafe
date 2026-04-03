// import { Link, NavLink, Outlet } from "react-router-dom";
// import { assets } from "../../assets/assets";
// import { useAppContext } from "../../context/AppContext";
// import toast from "react-hot-toast";
// import logoImage from '../../assets/logo.png';
// const SellerLayout = () => {

//     const { axios, navigate } = useAppContext();


//     const sidebarLinks = [
//         { name: "Add Product", path: "/seller", icon: assets.add_icon },
//         { name: "Product List", path: "/seller/product-list", icon: assets.product_list_icon },
//         { name: "Orders", path: "/seller/orders", icon: assets.order_icon },
//     ];

//     const logout = async ()=>{
//         try {
//             const { data } = await axios.get('/api/seller/logout');
//             if(data.success){
//                 toast.success(data.message)
//                 navigate('/')
//             }else{
//                 toast.error(data.message)
//             }
//         } catch (error) {
//             toast.error(error.message)
//         }
//     }

//     return (
//         <>
//             <div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300  bg-white">
//                 {/* <Link to='/'>
//                     <img src={assets.logo} alt="log" className="cursor-pointer w-34 md:w-38" />
//                 </Link> */}
//                 <NavLink to="/">
//                           <img className="lg:h-13 h-9" src={logoImage} alt="logo" />
//                 </NavLink>
//                 <div className="flex items-center gap-5 text-gray-500">
//                     <p>Hi! Admin</p>
//                     <button onClick={logout} className='border rounded-full text-sm px-4 py-1'>Logout</button>
//                 </div>
//             </div>
//             <div className="flex">
//                <div className="md:w-64 w-16 border-r h-[95vh] text-base border-gray-300 pt-4 flex flex-col">
//                 {sidebarLinks.map((item) => (
//                     <NavLink to={item.path} key={item.name} end={item.path === "/seller"}
//                         className={({isActive})=>`flex items-center py-3 px-4 gap-3 
//                             ${isActive ? "border-r-4 md:border-r-[6px] bg-primary/10 border-primary text-primary"
//                                 : "hover:bg-gray-100/90 border-white"
//                             }`
//                         }
//                     >
//                         <img src={item.icon} alt="" className="w-7 h-7" />
//                         <p className="md:block hidden text-center">{item.name}</p>
//                     </NavLink>
//                 ))}
//             </div> 
//                 <Outlet/>
//             </div>
             
//         </>
//     );
// };

// export default SellerLayout;


// import { Link, NavLink, Outlet } from "react-router-dom";
// import { assets } from "../../assets/assets";
// import { useAppContext } from "../../context/AppContext";
// import toast from "react-hot-toast";
// import logoImage from '../../assets/logo.png';

// const SellerLayout = () => {
//   const { axios, navigate } = useAppContext();

//   const sidebarLinks = [
//     { name: "Add Product", path: "/seller", icon: assets.add_icon },
//     { name: "Product List", path: "/seller/product-list", icon: assets.product_list_icon },
//     { name: "Orders", path: "/seller/orders", icon: assets.order_icon },
//   ];

//   const logout = async () => {
//     try {
//       const { data } = await axios.get('/api/seller/logout');
//       if (data.success) {
//         toast.success(data.message);
//         navigate('/');
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   return (
//     <>
//       {/* 🔝 Fixed Top Navbar */}
//       <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 h-16 border-b border-gray-300 bg-white">
//         <NavLink to="/">
//           <img className="lg:h-13 h-9" src={logoImage} alt="logo" />
//         </NavLink>
//         <div className="flex items-center gap-5 text-gray-500">
//           <p>Hi! Admin</p>
//           <button onClick={logout} className="border rounded-full text-sm px-4 py-1">Logout</button>
//         </div>
//       </div>

//       {/* 🧾 Sidebar + Main Content */}
//       <div className="flex"> {/* Padding top to avoid fixed navbar overlap */}
//         {/* 📚 Sidebar */}
//         <div className="md:w-64 w-16 border-r h-[calc(100vh-4rem)] text-base border-gray-300 pt-4 flex flex-col bg-white fixed left-0 top-16 z-40">
//           {sidebarLinks.map((item) => (
//             <NavLink
//               to={item.path}
//               key={item.name}
//               end={item.path === "/seller"}
//               className={({ isActive }) =>
//                 `flex items-center py-3 px-4 gap-3 
//                 ${isActive
//                   ? "border-r-4 md:border-r-[6px] bg-primary/10 border-primary text-primary"
//                   : "hover:bg-gray-100/90 border-white"
//                 }`
//               }
//             >
//               <img src={item.icon} alt="" className="w-7 h-7" />
//               <p className="md:block hidden text-center">{item.name}</p>
//             </NavLink>
//           ))}
//         </div>

//         {/* 📦 Page Content */}
//         <div className="ml-16 md:ml-64 w-full">
//           <Outlet />
//         </div>
//       </div>
//     </>
//   );
// };

// export default SellerLayout;

// import { NavLink, Outlet } from "react-router-dom";
// import { assets } from "../../assets/assets";
// import { useAppContext } from "../../context/AppContext";
// import toast from "react-hot-toast";
// import logoImage from '../../assets/logo.png';

// const SellerLayout = () => {
//   const { axios, navigate } = useAppContext();

//   const sidebarLinks = [
//     { name: "Dashboard", path: "/admin", icon: assets.add_icon },
//     { name: "Products", path: "/admin/menu-list", icon: assets.product_list_icon },
//     { name: "Orders", path: "/admin/orders", icon: assets.order_icon },
//   ];

//   const logout = async () => {
//     try {
//       const { data } = await axios.get('/api/seller/logout');
//       if (data.success) {
//         toast.success(data.message);
//         navigate('/');
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   return (
//     <div className="bg-gray-950 min-h-screen text-white">

//       {/* 🔝 Navbar */}
//       <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 h-16 border-b border-gray-800 bg-gray-900">

//         <NavLink to="/" className="flex items-center gap-2">
//           <img className="h-9" src={logoImage} alt="logo" />
//           <span className="hidden md:block font-semibold text-lg">
//             Admin Panel
//           </span>
//         </NavLink>

//         <div className="flex items-center gap-6">
//           <p className="text-gray-400 text-sm">Hi, Admin</p>
//           <button
//             onClick={logout}
//             className="bg-gray-800 hover:bg-gray-700 px-4 py-1.5 rounded-full text-sm transition"
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* 📚 Sidebar */}
//       <div className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-16 md:w-64 bg-gray-900 border-r border-gray-800 flex flex-col pt-4">

//         {sidebarLinks.map((item) => (
//           <NavLink
//             key={item.name}
//             to={item.path}
//             end={item.path === "/seller"}
//             className={({ isActive }) =>
//               `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition
//               ${isActive
//                 ? "bg-gray-800 text-white shadow-md"
//                 : "text-gray-400 hover:bg-gray-800 hover:text-white"
//               }`
//             }
//           >
//             <img src={item.icon} alt="" className="w-6 h-6" />
//             <span className="hidden md:block text-sm font-medium">
//               {item.name}
//             </span>
//           </NavLink>
//         ))}
//       </div>

//       {/* 📦 Main Content */}
//       <div className="ml-16 md:ml-64 pt-20 px-4 md:px-6">
//         <Outlet />
//       </div>

//     </div>
//   );
// };

// export default SellerLayout;

// import { NavLink, Outlet } from "react-router-dom";
// import { assets } from "../../assets/assets";
// import { useAppContext } from "../../context/AppContext";
// import toast from "react-hot-toast";
// import logoImage from '../../assets/logo.png';

// const SellerLayout = () => {
//   const { axios, navigate } = useAppContext();

//   const sidebarLinks = [
//     { name: "Dashboard", path: "/admin", icon: assets.add_icon },
//     { name: "Products", path: "/admin/menu-list", icon: assets.product_list_icon },
//     { name: "Orders", path: "/admin/orders", icon: assets.order_icon },
//   ];

//   const logout = async () => {
//     try {
//       const { data } = await axios.get('/api/seller/logout');
//       if (data.success) {
//         toast.success(data.message);
//         navigate('/');
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#0f1115] text-gray-200 flex flex-col">
//       {/* 🔝 Navbar (NOT FIXED) */}
//       <div className="flex items-center justify-between px-6 h-16 border-b border-gray-800 bg-[#151821]">
// {
//         <NavLink to="/" className="flex items-center gap-2">
//           <img className="h-9" src={logoImage} alt="logo" />
//           <span className="hidden md:block font-semibold text-lg">
//             Admin Panel
//           </span>
//         </NavLink> }

//         <div className="flex items-center gap-6">
//           <p className="text-gray-400 text-sm">Hi, Admin</p>
//           <button
//             onClick={logout}
//             className="bg-gray-800 hover:bg-gray-700 px-4 py-1.5 rounded-full text-sm transition"
//           >
//             Logout
//           </button>
//         </div>
//       </div>

//       {/* 🔽 Main Layout */}
//       <div className="flex flex-1">

//         {/* 📚 Sidebar (NOT FIXED) */}
//         <div className="w-16 md:w-64 bg-[#151821] border-r border-gray-800 flex flex-col py-4">

//           {sidebarLinks.map((item) => (
//             <NavLink
//               key={item.name}
//               to={item.path}
//               end={item.path === "/admin"}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition
//                 ${isActive
//                   ? "bg-gray-800 text-white shadow"
//                   : "text-gray-400 hover:bg-gray-800 hover:text-white"
//                 }`
//               }
//             >
//               <img src={item.icon} className="w-6 h-6" />
//               <span className="hidden md:block text-sm font-medium">
//                 {item.name}
//               </span>
//             </NavLink>
//           ))}
//         </div>

//         {/* 📦 Content (SCROLLABLE) */}
//         <div className="flex-1 p-4 md:p-6 overflow-y-auto">
//           <Outlet />
//         </div>

//       </div>
//     </div>
//   );
// };

// export default SellerLayout;

import { NavLink, Outlet } from "react-router-dom";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import logoImage from "../../assets/logo.png";
import { useState } from "react";

const SellerLayout = () => {
  const { axios, navigate } = useAppContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarLinks = [
    { name: "Dashboard", path: "/admin", icon: assets.add_icon },
    { name: "Products", path: "/admin/menu-list", icon: assets.product_list_icon },
    { name: "Orders", path: "/admin/orders", icon: assets.order_icon },
  ];

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/seller/logout");
      if (data.success) {
        toast.success(data.message);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1115] text-gray-200 flex flex-col">

      {/* 🔝 Navbar */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-6 h-16 border-b border-gray-800 bg-[#151821]">

        {/* LEFT */}
        <div className="flex items-center gap-3">

          {/* ☰ Mobile Menu */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-gray-300"
          >
            ☰
          </button>

          <NavLink to="/" className="flex items-center gap-2">
            <img className="h-8 md:h-9" src={logoImage} alt="logo" />
            <span className="hidden sm:block font-semibold text-lg">
              Admin Panel
            </span>
          </NavLink>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4 md:gap-6">
          <p className="text-gray-400 text-xs sm:text-sm">Hi, Admin</p>
          <button
            onClick={logout}
            className="bg-gray-800 hover:bg-gray-700 px-3 py-1.5 md:px-4 rounded-full text-xs sm:text-sm transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* 🔽 Main Layout */}
      <div className="flex flex-1 relative">

        {/* 🔥 MOBILE OVERLAY */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
        )}

        {/* 📚 Sidebar */}
        <div
          className={`
            fixed md:static z-50 top-0 left-0 h-full
            w-64 bg-[#151821] border-r border-gray-800
            transform transition-transform duration-300
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            md:translate-x-0
          `}
        >
          {/* CLOSE BUTTON (MOBILE) */}
          <div className="flex justify-end p-4 md:hidden">
            <button onClick={() => setSidebarOpen(false)}>✕</button>
          </div>

          <div className="flex flex-col py-4">
            {sidebarLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/admin"}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition
                  ${
                    isActive
                      ? "bg-gray-800 text-white shadow"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                  }`
                }
              >
                <img src={item.icon} className="w-5 h-5" />
                <span className="text-sm font-medium">{item.name}</span>
              </NavLink>
            ))}
          </div>
        </div>

        {/* 📦 Content */}
        <div className="flex-1 p-3 sm:p-4 md:p-6 overflow-y-auto">
          <Outlet />
        </div>

      </div>
    </div>
  );
};

export default SellerLayout;